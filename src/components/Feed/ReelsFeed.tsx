import React, { useState } from 'react';
import { VideoItem } from './VideoItem';
import '../../styles/reels.css';

// Mock data for initial development
const MOCK_VIDEOS = [
    {
        id: '1',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-lighting-in-the-city-at-night-21895-large.mp4',
        title: 'Nicho: Estética Profissional',
        description: 'Aulão completo de limpeza de pele profunda. Link na bio!',
    },
    {
        id: '2',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-tree-with-yellow-flowers-1173-large.mp4',
        title: 'Nicho: Decoração Minimalista',
        description: 'Dicas incríveis para renovar seu quarto sem gastar muito.',
    }
];

export const ReelsFeed: React.FC = () => {
    const [videos] = useState(MOCK_VIDEOS);

    // Aqui entrará a lógica de prefetching e carregamento do Firestore futuramente

    return (
        <div className="reels-container">
            {videos.map((video) => (
                <VideoItem
                    key={video.id}
                    videoUrl={video.videoUrl}
                    title={video.title}
                    description={video.description}
                    onDownload={() => alert('Download em breve! Assine o plano Premium.')}
                />
            ))}
        </div>
    );
};
