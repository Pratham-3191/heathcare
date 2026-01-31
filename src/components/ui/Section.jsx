import React from 'react';
import { cn } from './Button';

const Section = ({
    children,
    className,
    id,
    background = 'white', // 'white', 'gray', 'primary'
}) => {
    const backgrounds = {
        white: 'bg-white',
        gray: 'bg-secondary-50',
        primary: 'bg-primary-50',
    };

    return (
        <section
            id={id}
            className={cn("py-16 md:py-24", backgrounds[background], className)}
        >
            <div className="container mx-auto px-4 md:px-6">
                {children}
            </div>
        </section>
    );
};

export default Section;
