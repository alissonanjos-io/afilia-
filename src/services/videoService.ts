import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    orderBy,
    doc,
    serverTimestamp
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase/config';

export interface VideoMetadata {
    id?: string;
    title: string;
    niche: string;
    platform: 'TikTok' | 'Instagram' | 'Kwai';
    videoUrl: string;
    thumbnailUrl?: string;
    downloads: number;
    favorites: number;
    createdAt: any;
    status: 'published' | 'draft' | 'archived';
}

const COLLECTION_NAME = 'videos';

export const videoService = {
    // Buscar todos os vídeos publicados
    getPublishedVideos: async () => {
        try {
            const q = query(
                collection(db, COLLECTION_NAME),
                where('status', '==', 'published'),
                orderBy('createdAt', 'desc')
            );
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as VideoMetadata[];
        } catch (error) {
            console.error("Erro ao buscar vídeos:", error);
            return [];
        }
    },

    // Upload de vídeo para o Storage e salvar no Firestore
    uploadVideo: async (file: File, metadata: Omit<VideoMetadata, 'videoUrl' | 'downloads' | 'favorites' | 'createdAt' | 'status'>) => {
        try {
            // 1. Upload do arquivo para o Firebase Storage
            const storageRef = ref(storage, `videos/${Date.now()}_${file.name}`);
            const snapshot = await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(snapshot.ref);

            // 2. Salvar metadados no Firestore
            const docData: VideoMetadata = {
                ...metadata,
                videoUrl: downloadURL,
                downloads: 0,
                favorites: 0,
                createdAt: serverTimestamp(),
                status: 'published'
            };

            await addDoc(collection(db, COLLECTION_NAME), docData);
            return true;
        } catch (error) {
            console.error("Erro no upload do vídeo:", error);
            throw error;
        }
    },

    // Incrementar contador de downloads
    incrementDownloads: async (_videoId: string) => {
        // Nota: Em produção, usar increment() do Firestore
        // const docRef = doc(db, COLLECTION_NAME, videoId);
        // updateDoc(docRef, { downloads: increment(1) });
    }

};
