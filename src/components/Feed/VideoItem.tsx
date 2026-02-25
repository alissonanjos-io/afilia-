import React from 'react';
import { Heart, Download, MessageCircle, Share2 } from 'lucide-react';
import '../../styles/reels.css';

interface VideoItemProps {
    videoUrl: string;
    title: string;
    description: string;
    isLiked?: boolean;
    onLike?: () => void;
    onDownload?: () => void;
}

export const VideoItem: React.FC<VideoItemProps> = ({
    videoUrl,
    title,
    description,
    isLiked,
    onLike,
    onDownload
}) => {
    return (
        <div className="reels-video-item">
            <video
                className="video-player"
                src={videoUrl}
                loop
                playsInline
                autoPlay
                muted
            />

            <div className="video-overlay">
                <div className="video-info">
                    <h3>{title}</h3>
                    <p>{description}</p>
                </div>

                <div className="video-actions">
                    <button className="action-btn" onClick={onLike}>
                        <div className={`btn-circle ${isLiked ? 'liked' : 'glass'}`}>
                            <Heart size={24} fill={isLiked ? 'var(--danger)' : 'none'} color={isLiked ? 'var(--danger)' : 'white'} />
                        </div>
                        <span>82.4K</span>
                    </button>

                    <button className="action-btn">
                        <div className="btn-circle glass">
                            <MessageCircle size={24} color="white" />
                        </div>
                        <span>1.2K</span>
                    </button>

                    <button className="action-btn" onClick={onDownload}>
                        <div className="btn-circle glass" style={{ backgroundColor: 'var(--primary)' }}>
                            <Download size={24} color="white" />
                        </div>
                        <span>Baixar</span>
                    </button>

                    <button className="action-btn">
                        <div className="btn-circle glass">
                            <Share2 size={24} color="white" />
                        </div>
                        <span>Partilhar</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
