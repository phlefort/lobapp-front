'use client'; // Marking as client component for interactions like buttons if needed, though mostly static display here.
// Ideally should be server component with client leaves, but for now let's keep it simple as we have little interactivity logic.
// Actually, let's keep it server if possible, but the components are presentation.
// The provided components use standard HTML elements.

import React from 'react';
import ProfileHeader from '@/components/elu/ProfileHeader';
import StatsGrid from '@/components/elu/StatsGrid';
import BioSection from '@/components/elu/BioSection';
import NetworkGraph from '@/components/elu/NetworkGraph';
import KeyVotesTable from '@/components/elu/KeyVotesTable';
import ActivityTimeline from '@/components/elu/ActivityTimeline';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

// Mock data (static parts)
const MOCK_DATA_TEMPLATE = {
    bio: "Biographie non disponible pour le moment.",
    tags: ["#Général"],
    votes: [
        { date: "12 Oct", bill: "Loi Programmation Énergie", vote: "POUR" },
        { date: "05 Oct", bill: "Budget Sécurité Sociale", vote: "CONTRE" },
        { date: "28 Sep", bill: "Rénovation Thermique", vote: "ABST." }
    ],
    activities: [
        {
            type: "Question au Gouvernement",
            date: "Récemment",
            title: "Activité parlementaire",
            description: "Intervention en scéance publique.",
            color: "bg-primary"
        }
    ]
};

export default function ActorPage() {
    const params = useParams();
    const id = params?.id as string;

    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            setLoading(true);
            try {
                const res = await fetch(`http://127.0.0.1:8001/acteurs/${id}`);
                if (!res.ok) throw new Error("Impossible de récupérer les données de l'élu");
                const apiData = await res.json();

                // Merge API data with mock template for UI structure
                setData({
                    actor: {
                        prenom: apiData.actor.prenom,
                        nom: apiData.actor.nom,
                        civ: apiData.actor.civ,
                        mandat: "Parlementaire", // Placeholder
                        active_mandat: true,
                        circonscription: "Circonscription non renseignée",
                        groupe: "Groupe non renseigné",
                        photoUrl: "https://www.assemblee-nationale.fr/img/avatars/defaut.svg" // Generic placeholder
                    },
                    stats: {
                        affinity: 50, // Mock
                        affinityChange: 0,
                        presence: apiData.stats.questions_count > 0 ? 80 : 20, // Inference
                        presenceChange: 0,
                        influence: `${apiData.stats.amendments_count} AMD`,
                        influenceLabel: "Amendements"
                    },
                    bio: MOCK_DATA_TEMPLATE.bio,
                    tags: MOCK_DATA_TEMPLATE.tags,
                    votes: MOCK_DATA_TEMPLATE.votes, // Keep mock votes for layout
                    activities: MOCK_DATA_TEMPLATE.activities
                });
            } catch (err) {
                console.error(err);
                setError("Erreur lors du chargement du profil");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    if (loading) return <div className="p-8 text-center">Chargement du profil...</div>;
    if (error || !data) return <div className="p-8 text-center text-red-500">{error || "Profil introuvable"}</div>;

    return (
        <div className="flex-1 space-y-6">
            <ProfileHeader actor={data.actor} />

            <StatsGrid stats={data.stats} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column (2/3) */}
                <div className="lg:col-span-2 space-y-6">
                    <BioSection bio={data.bio} tags={data.tags} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <NetworkGraph />
                        <KeyVotesTable votes={data.votes} />
                    </div>
                </div>

                {/* Right Column (1/3) - Timeline */}
                <div className="lg:col-span-1">
                    <ActivityTimeline activities={data.activities} />
                </div>
            </div>
        </div>
    );
}
