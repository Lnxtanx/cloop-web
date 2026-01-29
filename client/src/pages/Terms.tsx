export function Terms() {
    return (
        <div className="min-h-screen bg-gray-50 py-20 px-5 lg:px-20">
            <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-sm">
                <h1 className="text-4xl font-bold mb-8 text-gray-900">Terms & Conditions</h1>

                <div className="prose prose-lg text-gray-600">
                    <p className="mb-6">Last updated: {new Date().toLocaleDateString()}</p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">1. Agreement to Terms</h2>
                    <p className="mb-4">
                        By accessing or using our website and services, you agree to be bound by these Terms and Conditions.
                        If you disagree with any part of the terms, then you may not access the Service.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">2. Intellectual Property</h2>
                    <p className="mb-4">
                        The Service and its original content, features and functionality are and will remain the exclusive property of Cloop and its licensors.
                        The Service is protected by copyright, trademark, and other laws of both the Country and foreign countries.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">3. User Accounts</h2>
                    <p className="mb-4">
                        When you create an account with us, you must provide us information that is accurate, complete, and current at all times.
                        Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">4. Limitation of Liability</h2>
                    <p className="mb-4">
                        In no event shall Cloop, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental,
                        special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                    </p>
                </div>
            </div>
        </div>
    );
}
