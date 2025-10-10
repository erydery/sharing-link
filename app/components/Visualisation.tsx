"use client"
import { SocialLink } from '@prisma/client'
import React from 'react'
import Avatar from './Avatar';
import LinkComponent from './LinkComponent';
import EmptyState from './EmptyState';

interface VisualisationProps {
    socialLinks: SocialLink[],
    pseudo: string,
    theme: string
}




const baseUrl =
    typeof window !== "undefined"
        ? window.location.origin
        : process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

const Visualisation: React.FC<VisualisationProps> = ({ socialLinks, pseudo, theme }) => {
    const activeLinks = socialLinks.filter(link => link.active);

    return (
        <div className='mockup-browser bg-base-200 hidden md:block'>
            <div className='mockup-browser-toolbar'>
                <div className='input'>
                    <span className='text-sm'>
                        {`${baseUrl}/page/${pseudo}`}
                    </span>
                </div>
            </div>

            <div data-theme={`${theme}`} className='h-full bg-base-100 flex flex-col items-center justify-center space-y-2 p-5'>
                <Avatar pseudo={pseudo} />
                <div className='w-full'>
                    {activeLinks.length > 0 ? (
                        <div className='w-full space-y-2'>
                            {activeLinks.map((link) => (
                                <LinkComponent
                                    key={link.id}
                                    socialLink={link}
                                    readonly={true}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className='flex justify-center items-center w-full'>
                            <EmptyState IconComponent={"Cable"} message={" Aucun lien disponible"} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Visualisation;
