import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Bot, User, Send, CheckCircle, XCircle } from "lucide-react";
import { Product } from "@/types";

interface BargainingBotProps {
    product: Product;
    isOpen: boolean;
    onClose: () => void;
    onAcceptOffer: (price: number) => void;
}

interface Message {
    id: string;
    sender: "bot" | "user";
    text: string;
    type?: "text" | "offer_accepted" | "offer_rejected";
}

const BargainingBot = ({ product, isOpen, onClose, onAcceptOffer }: BargainingBotProps) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [status, setStatus] = useState<"idle" | "negotiating" | "success" | "failed">("idle");
    const [attempts, setAttempts] = useState(0);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const MAX_ATTEMPTS = 3;
    const MIN_PRICE_PERCENTAGE = 0.85; // 15% off max discount
    const minPrice = Math.round(product.price * MIN_PRICE_PERCENTAGE);

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([
                {
                    id: "welcome",
                    sender: "bot",
                    text: `Hi! I see you're interested in the ${product.name}. It's listed at ₹${product.price}. What's your offer?`,
                },
            ]);
            setStatus("negotiating");
        }
    }, [isOpen, product]);

    useEffect(() => {
        if (scrollAreaRef.current) {
            const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
            if (scrollContainer) {
                scrollContainer.scrollTop = scrollContainer.scrollHeight;
            }
        }
    }, [messages]);

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;

        const userOffer = parseFloat(inputValue);
        const newMessage: Message = {
            id: Date.now().toString(),
            sender: "user",
            text: `I'd like to buy it for ₹${inputValue}`,
        };

        setMessages((prev) => [...prev, newMessage]);
        setInputValue("");

        if (isNaN(userOffer)) {
            setTimeout(() => {
                setMessages((prev) => [
                    ...prev,
                    {
                        id: Date.now().toString(),
                        sender: "bot",
                        text: "Please enter a valid number for your offer.",
                    },
                ]);
            }, 500);
            return;
        }

        setAttempts((prev) => prev + 1);

        setTimeout(() => {
            processOffer(userOffer);
        }, 1000);
    };

    const processOffer = (offer: number) => {
        if (offer >= minPrice) {
            // Accept offer
            setStatus("success");
            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now().toString(),
                    sender: "bot",
                    text: `Deal! I can let you have it for ₹${offer}.`,
                    type: "offer_accepted",
                },
            ]);
        } else {
            // Reject or Counter
            if (attempts >= MAX_ATTEMPTS - 1) {
                setStatus("failed");
                setMessages((prev) => [
                    ...prev,
                    {
                        id: Date.now().toString(),
                        sender: "bot",
                        text: `I'm sorry, I can't go that low. The best I can do is ₹${product.price}.`,
                        type: "offer_rejected",
                    },
                ]);
            } else {
                const counterOffer = Math.round(product.price * (0.95 - (attempts * 0.02))); // Slowly lower price
                setMessages((prev) => [
                    ...prev,
                    {
                        id: Date.now().toString(),
                        sender: "bot",
                        text: `That's a bit too low for me. How about ₹${counterOffer}?`,
                    },
                ]);
            }
        }
    };

    const handleAcceptDeal = () => {
        // Find the last user offer that was accepted
        // In this simple logic, if status is success, the last user input was the accepted price
        // But to be safe, we can just take the price from the last user message or re-calculate
        // For simplicity, let's assume the user's last valid number was the offer.
        // A better way is to store the 'acceptedPrice' in state.

        // Let's re-parse the last user message for the price or just use the logic that if we are here, the last offer was good.
        // We can iterate backwards to find the last user offer.
        const lastUserMessage = [...messages].reverse().find(m => m.sender === 'user');
        if (lastUserMessage) {
            const price = parseFloat(lastUserMessage.text.replace(/[^0-9.]/g, ''));
            if (!isNaN(price)) {
                onAcceptOffer(price);
                onClose();
            }
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Bot className="h-6 w-6 text-primary" />
                        AI Bargaining Bot
                    </DialogTitle>
                    <DialogDescription>
                        Negotiate a better price for {product.name}
                    </DialogDescription>
                </DialogHeader>

                <ScrollArea className="h-[300px] pr-4" ref={scrollAreaRef}>
                    <div className="flex flex-col gap-4">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex gap-2 ${message.sender === "user" ? "flex-row-reverse" : "flex-row"
                                    }`}
                            >
                                <div
                                    className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.sender === "user"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted"
                                        }`}
                                >
                                    {message.sender === "user" ? (
                                        <User className="h-4 w-4" />
                                    ) : (
                                        <Bot className="h-4 w-4" />
                                    )}
                                </div>
                                <div
                                    className={`rounded-lg p-3 text-sm max-w-[80%] ${message.sender === "user"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted"
                                        }`}
                                >
                                    {message.text}
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>

                <div className="mt-4">
                    {status === "success" ? (
                        <Button className="w-full bg-green-600 hover:bg-green-700" onClick={handleAcceptDeal}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Add to Cart at Negotiated Price
                        </Button>
                    ) : status === "failed" ? (
                        <Button variant="destructive" className="w-full" onClick={onClose}>
                            <XCircle className="mr-2 h-4 w-4" />
                            Negotiation Failed
                        </Button>
                    ) : (
                        <div className="flex gap-2">
                            <Input
                                placeholder="Enter your offer..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                                type="number"
                            />
                            <Button onClick={handleSendMessage} size="icon">
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default BargainingBot;
