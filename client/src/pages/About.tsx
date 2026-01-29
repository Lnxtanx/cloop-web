export function About() {
    return (
        <div className="min-h-screen bg-gray-50 py-20 px-5 lg:px-20">
            <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-sm">
                <h1 className="text-4xl font-bold mb-8 text-gray-900">About Us</h1>

                <div className="prose prose-lg text-gray-600">
                    <p className="lead text-xl mb-8">
                        Cloop is on a mission to democratize quality education through AI-powered personalized tutoring.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Our Story</h2>
                    <p className="mb-6">
                        Founded in 2024, Cloop emerged from a simple observation: every student learns differently, yet traditional
                        education often treats them the same. We built Cloop to bridge this gap, using advanced AI to adapt
                        to each student's unique learning style, pace, and needs.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Our Mission</h2>
                    <p className="mb-6">
                        We believe that personalized education is a right, not a privilege. Our goal is to make high-quality,
                        private tutoring accessible to students worldwide, regardless of their background or location.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">The Team</h2>
                    <p className="mb-4">
                        We are a team of educators, engineers, and designers passionate about the future of learning.
                        We work tirelessly to create tools that empower students to achieve their full potential.
                    </p>
                </div>
            </div>
        </div>
    );
}
