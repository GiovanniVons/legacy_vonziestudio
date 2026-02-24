import React from 'react';

const FAQSchema = ({ faqs }) => {
    if (!faqs || faqs.length === 0) return null;

    return (
        <div className="hidden-seo-data" style={{ display: 'none' }}>
            <div itemScope itemType="https://schema.org/FAQPage">
                {faqs.map((faq, index) => (
                    <div key={index} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                        <h3 itemProp="name">{faq.question}</h3>
                        <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                            <div itemProp="text">
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQSchema;
