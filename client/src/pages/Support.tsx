import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export function Support() {
    return (
        <div className="min-h-screen bg-gray-50 py-20 px-5 lg:px-20">
            <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-sm">
                <h1 className="text-4xl font-bold mb-8 text-gray-900">Support Center</h1>

                <div className="mb-12">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Frequently Asked Questions</h2>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>How does the AI Tutor work?</AccordionTrigger>
                            <AccordionContent>
                                Our AI Tutor analyzes your learning patterns and performance to create a personalized study plan.
                                It adapts in real-time to focus on areas where you need the most improvement.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>Can I cancel my subscription anytime?</AccordionTrigger>
                            <AccordionContent>
                                Yes, you can cancel your subscription at any time. You will continue to have access to premium features
                                until the end of your current billing period.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger>Is there a mobile app available?</AccordionTrigger>
                            <AccordionContent>
                                Yes! Cloop is available on both iOS and Android platforms. You can download it from the
                                App Store or Google Play Store.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

                <div className="bg-[#f8f5ff] p-8 rounded-2xl">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Still need help?</h2>
                    <p className="text-gray-600 mb-6">
                        Our support team is available 24/7 to assist you with any questions or issues you may have.
                    </p>
                    <Button className="bg-[#683bda] hover:bg-[#5a32b9] text-white">
                        Contact Support
                    </Button>
                </div>
            </div>
        </div>
    );
}
