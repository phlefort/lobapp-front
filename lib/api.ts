const API_URL = "http://127.0.0.1:8001";

export interface SearchResult {
    title: string;
    snippet: string;
    source_type: string;
    source_id: number;
}

export interface Actor {
    uid: string;
    nom: string;
    prenom: string;
    civ?: string;
}

export interface Stats {
    amendments_count: number;
    questions_count: number;
}

export interface Dossier {
    id: number;
    title: string;
    nor_code?: string;
    normalized_title?: string;
}

export async function getDossier(id: string): Promise<Dossier | null> {
    try {
        const res = await fetch(`${API_URL}/dossiers/${id}`);
        if (!res.ok) return null;
        return await res.json();
    } catch (e) {
        console.error(e);
        return null;
    }
}

export async function search(query: string): Promise<SearchResult[]> {
    if (!query) return [];
    try {
        const res = await fetch(`${API_URL}/search/?q=${encodeURIComponent(query)}`);
        if (!res.ok) return [];
        return await res.json();
    } catch (e) {
        console.error(e);
        return [];
    }
}

export async function getActor(id: string): Promise<{ actor: Actor, stats: Stats } | null> {
    try {
        const res = await fetch(`${API_URL}/acteurs/${id}`);
        if (!res.ok) return null;
        return await res.json();
    } catch (e) {
        console.error(e);
        return null;
    }
}

export async function getAlerts() {
    try {
        const res = await fetch(`${API_URL}/monitoring/alerts`);
        return await res.json();
    } catch (e) {
        console.error(e);
        return null;
    }
}
