import React from 'react';
import { Lightbulb, Info, Star } from 'lucide-react';

const calloutConfig = {
    tip: {
        icon: Lightbulb,
        borderColor: 'border-accent',
        bgColor: 'bg-accent/5',
        iconColor: 'text-accent'
    },
    note: {
        icon: Info,
        borderColor: 'border-primary/30',
        bgColor: 'bg-primary/5',
        iconColor: 'text-primary'
    },
    'key-takeaway': {
        icon: Star,
        borderColor: 'border-accent',
        bgColor: 'bg-accent/5',
        iconColor: 'text-accent'
    }
};

const renderBlock = (block, index) => {
    switch (block.type) {
        case 'heading':
            if (block.level === 2) {
                return (
                    <h2
                        key={index}
                        id={block.id}
                        className="font-heading font-bold text-3xl md:text-4xl text-primary tracking-tight mt-20 mb-8"
                    >
                        {block.text}
                    </h2>
                );
            }
            return (
                <h3
                    key={index}
                    id={block.id}
                    className="font-heading font-bold text-2xl md:text-3xl text-primary tracking-tight mt-14 mb-6"
                >
                    {block.text}
                </h3>
            );

        case 'paragraph':
            return (
                <p
                    key={index}
                    className="text-lg md:text-xl text-textdark/80 leading-loose mb-8"
                >
                    {block.text}
                </p>
            );

        case 'list': {
            const ListTag = block.style === 'numbered' ? 'ol' : 'ul';
            return (
                <ListTag
                    key={index}
                    className={`mb-8 space-y-3 text-lg md:text-xl text-textdark/80 leading-relaxed ${
                        block.style === 'numbered' ? 'list-decimal pl-6' : ''
                    }`}
                >
                    {block.items.map((item, i) => (
                        <li key={i} className={block.style === 'bullet' ? 'flex items-start gap-3' : ''}>
                            {block.style === 'bullet' && (
                                <span className="text-accent mt-1.5 shrink-0">&#8226;</span>
                            )}
                            <span>{item}</span>
                        </li>
                    ))}
                </ListTag>
            );
        }

        case 'callout': {
            const config = calloutConfig[block.variant] || calloutConfig.note;
            const Icon = config.icon;
            return (
                <div
                    key={index}
                    className={`${config.bgColor} border-l-4 ${config.borderColor} p-6 md:p-8 mb-10 rounded-r-3xl`}
                >
                    {block.title && (
                        <div className="flex items-center gap-3 mb-3">
                            <Icon size={18} className={config.iconColor} />
                            <strong className="text-primary font-bold text-xs tracking-widest uppercase">
                                {block.title}
                            </strong>
                        </div>
                    )}
                    <p className="text-textdark/80 text-lg m-0 leading-relaxed">
                        {block.text}
                    </p>
                </div>
            );
        }

        default:
            return null;
    }
};

const JournalBlockRenderer = ({ body }) => {
    if (!body || !Array.isArray(body)) return null;

    return (
        <article className="max-w-none">
            {body.map((block, index) => renderBlock(block, index))}
        </article>
    );
};

export default JournalBlockRenderer;
