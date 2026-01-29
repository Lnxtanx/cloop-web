export function Privacy() {
    return (
        <div className="min-h-screen bg-gray-50 py-20 px-5 lg:px-20">
            <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-sm">
                <h1 className="text-4xl font-bold mb-8 text-gray-900">Privacy Policy</h1>

                <div className="prose prose-lg text-gray-600">
                    <p className="mb-6">Last updated: {new Date().toLocaleDateString()}</p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">1. Introduction</h2>
                    <p className="mb-4">
                        Welcome to Cloop. We respect your privacy and are committed to protecting your personal data.
                        This privacy policy will inform you as to how we look after your personal data when you visit our website
                        and tell you about your privacy rights and how the law protects you.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">2. Data We Collect</h2>
                    <p className="mb-4">
                        We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
                    </p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li>Identity Data includes first name, last name, username or similar identifier.</li>
                        <li>Contact Data includes billing address, delivery address, email address and telephone numbers.</li>
                        <li>Technical Data includes internet protocol (IP) address, your login data, browser type and version.</li>
                    </ul>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">3. How We Use Your Data</h2>
                    <p className="mb-4">
                        We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                    </p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
                        <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
