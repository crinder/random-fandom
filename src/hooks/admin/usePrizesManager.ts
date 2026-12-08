import { useState, useEffect, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { createPrizesAction, getPrizesAction, updatePrizesAction, deletePrizesAction } from "@/actions/prizes.actions";
import { getPlansAction } from "@/actions/plans.actions";
import { CreatePrizesDto } from "@/types/prizes.types";

export const usePrizesManager = () => {
  const searchParams = useSearchParams();
  const queryPlanId = searchParams.get("planId") || "";

  const [prizes, setPrizes] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Form states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [planId, setPlanId] = useState<string>(queryPlanId);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [stock, setStock] = useState("10");
  const [weight, setWeight] = useState("1");
  const [isLoss, setIsLoss] = useState(false);
  const [active, setActive] = useState(true);
  const [file, setFile] = useState<File | null>(null);

  // Fetch prizes
  const fetchPrizes = async () => {
    try {
      const res = await getPrizesAction();
      if (res.success && res.data) {
        setPrizes(res.data);
      }
    } catch (err: any) {
      console.error("Error al obtener los premios:", err);
    }
  };

  // Fetch active plans
  const fetchPlans = async () => {
    try {
      const res = await getPlansAction();
      if (res.success && res.data) {
        setPlans(res.data.filter((p: any) => p.active));
      }
    } catch (err: any) {
      console.error("Error al obtener los planes:", err);
    }
  };

  const loadData = async () => {
    setLoading(true);
    await Promise.all([fetchPrizes(), fetchPlans()]);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [queryPlanId]);

  const extractKeyFromUrl = (url: string) => {
    if (!url) return "";
    const matches = url.match(/prizes\/[^/]+$/);
    return matches ? matches[0] : url;
  };

  const startEdit = (prize: any) => {
    setEditingId(prize.id);
    setPlanId(String(prize.planId));
    setName(prize.name);
    setImageUrl(prize.imageUrl || "");
    setFile(null); // Clear file so they can opt to retain existing image
    setStock(String(prize.stock));
    setWeight(String(prize.weight));
    setIsLoss(prize.isLoss);
    setActive(prize.active);
    setFormError(null);
    setFormSuccess(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setPlanId("");
    setName("");
    setImageUrl("");
    setFile(null);
    setStock("10");
    setWeight("1");
    setIsLoss(false);
    setActive(true);
    setFormError(null);
    setFormSuccess(null);
  };

  const handleDelete = (id: number) => {
    if (!confirm("¿Estás seguro de que deseas eliminar este premio?")) return;
    startTransition(async () => {
      try {
        const result = await deletePrizesAction(id);
        if (result.success) {
          setFormSuccess("Premio eliminado correctamente");
          fetchPrizes();
        } else {
          setFormError(result.error || "Ocurrió un error al intentar eliminar el premio");
        }
      } catch (err: any) {
        setFormError(err.message || "Error al intentar eliminar el premio");
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    console.log("[CLIENT] Submitting form. File state is:", file, "Editing ID is:", editingId);

    if (!planId) {
      setFormError("Debes seleccionar un plan");
      return;
    }
    if (name.trim().length < 3) {
      setFormError("El nombre debe tener al menos 3 caracteres");
      return;
    }
    if (!file && !imageUrl) {
      setFormError("La imagen es obligatoria");
      return;
    }
    const parsedStock = parseInt(stock, 10);
    if (isNaN(parsedStock) || parsedStock < 0) {
      setFormError("El stock debe ser un número entero mayor o igual a 0");
      return;
    }
    const parsedWeight = parseInt(weight, 10);
    if (isNaN(parsedWeight) || parsedWeight < 0) {
      setFormError("El peso (probabilidad) debe ser un número entero mayor o igual a 0");
      return;
    }

    const formData = new FormData();
    formData.append("plan_id", planId);
    formData.append("name", name.trim());
    formData.append("stock", String(parsedStock));
    formData.append("weight", String(parsedWeight));
    formData.append("is_loss", String(isLoss));
    formData.append("active", String(active));
    if (file) {
      formData.append("image", file);
    }
    if (editingId !== null && imageUrl) {
      formData.append("image_url_existing", extractKeyFromUrl(imageUrl));
    }

    startTransition(async () => {
      try {
        const result = editingId !== null
          ? await updatePrizesAction(editingId, formData)
          : await createPrizesAction(formData);

        if (result.success) {
          setFormSuccess(editingId !== null
            ? `¡Premio "${name.trim()}" actualizado correctamente!`
            : `¡Premio "${name.trim()}" registrado correctamente!`
          );
          cancelEdit();
          // Refresh list
          fetchPrizes();
        } else {
          setFormError(result.error || "Ocurrió un error inesperado al guardar el premio");
        }
      } catch (err: any) {
        setFormError(err.message || "Error de red al intentar guardar el premio");
      }
    });
  };

  const handleFileChange = (selectedFile: File | null) => {
    console.log("[CLIENT] handleFileChange selectedFile:", selectedFile);
    if (!selectedFile) {
      setFile(null);
      setImageUrl("");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          canvas.toBlob(
            (blob) => {
              if (blob) {
                const webpFile = new File([blob], selectedFile.name.replace(/\.[^/.]+$/, "") + ".webp", {
                  type: "image/webp",
                });
                console.log("[CLIENT] Created WebP File:", webpFile);
                setFile(webpFile);
                setImageUrl(URL.createObjectURL(webpFile));
              } else {
                console.error("[CLIENT] canvas.toBlob returned null");
              }
            },
            "image/webp",
            0.85
          );
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(selectedFile);
  };

  const filteredPrizes = planId
    ? prizes.filter((p) => p.planId === Number(planId))
    : prizes;

  return {
    state: {
      prizes: filteredPrizes,
      plans,
      loading,
      formError,
      formSuccess,
      isPending,
      editingId,
      planId,
      name,
      imageUrl,
      stock,
      weight,
      isLoss,
      active,
    },
    actions: {
      setPlanId,
      setName,
      setImageUrl,
      setStock,
      setWeight,
      setIsLoss,
      setActive,
      setFormError,
      setFormSuccess,
      handleSubmit,
      loadData,
      handleFileChange,
      startEdit,
      cancelEdit,
      handleDelete,
    },
  };
};

export default usePrizesManager;
