"use client";

import { useGamesManager } from "@/hooks/admin/useGamesManager";
import GameForm from "@/components/admin/games/GameForm";
import GameList from "@/components/admin/games/GameList";

export default function GamesAdminPage() {
    const { state, actions } = useGamesManager();

    return (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form Section */}
            <div className="lg:col-span-5">
                <GameForm state={state} actions={actions} />
            </div>

            {/* List Section */}
            <div className="lg:col-span-7">
                <GameList state={state} actions={actions} />
            </div>
        </div>
    );
}