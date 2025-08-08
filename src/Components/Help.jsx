import React from 'react';

function Help() {
    const faqs = [
        {
            question: 'How can I track my order?',
            answer: 'You can track your order in real-time from the "My Orders" section after logging in.',
        },
        {
            question: 'What if I receive the wrong order?',
            answer: 'If your order is incorrect, please contact support through the app or website. We’ll resolve it quickly!',
        },
        {
            question: 'Can I cancel or modify my order?',
            answer: 'Yes, but only within a short window after placing it. Go to "My Orders" and select "Cancel" or "Modify".',
        },
        {
            question: 'How do I contact customer support?',
            answer: 'You can reach us via the in-app chat or call support from the "Help & Support" section.',
        },
    ];

    return (
        <div className="px-4 md:px-10 py-10 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-8 text-center">
                    Help & Support
                </h2>

                <div className="space-y-6">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-all duration-300"
                        >
                            <h3 className="text-lg md:text-xl font-semibold text-gray-800 dark:text-white mb-2">
                                {faq.question}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Help;
