import React from 'react';
import { cn } from './Button'; // Reusing cn utility

const Card = ({ children, className, ...props }) => {
    return (
        <div
            className={cn("bg-white rounded-xl shadow-sm border border-secondary-100 hover:shadow-md transition-shadow overflow-hidden", className)}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardHeader = ({ children, className }) => (
    <div className={cn("p-6 pb-3", className)}>{children}</div>
);

export const CardBody = ({ children, className }) => (
    <div className={cn("p-6 pt-3", className)}>{children}</div>
);

export const CardFooter = ({ children, className }) => (
    <div className={cn("p-6 pt-0 bg-secondary-50/50", className)}>{children}</div>
);

export const CardTitle = ({ children, className }) => (
    <h3 className={cn("text-xl font-semibold text-secondary-900", className)}>{children}</h3>
);

export const CardDescription = ({ children, className }) => (
    <p className={cn("text-secondary-500 mt-2", className)}>{children}</p>
);

export default Card;
