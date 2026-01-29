import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
    return (
        <div className="min-h-screen bg-gray-50 py-20 px-5 lg:px-20">
            <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-sm">
                <h1 className="text-4xl font-bold mb-8 text-gray-900">Contact Us</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <p className="text-lg text-gray-600 mb-8">
                            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>

                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                                <p className="text-gray-600">support@cloop.com</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">Office</h3>
                                <p className="text-gray-600">123 Innovation Drive<br />Tech City, TC 94043</p>
                            </div>
                        </div>
                    </div>

                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-700">Name</label>
                            <Input id="name" placeholder="Your name" />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                            <Input id="email" type="email" placeholder="you@example.com" />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                            <Textarea id="message" placeholder="How can we help?" className="min-h-[150px]" />
                        </div>

                        <Button type="submit" className="w-full bg-[#683bda] hover:bg-[#5a32b9] text-white">
                            Send Message
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
