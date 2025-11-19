
import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import "./index.css";
import { EVENT_CATEGORIES, CHAT_TEMPLATES } from "./data";

// Utility functions
const formatDate = (year) => {
    if (year < 0) return `${Math.abs(year)} BCE`;
    return `${year} CE`;
};

export function App() {
    const [events, setEvents] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All Events');
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [zoom, setZoom] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [chatMessages, setChatMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [viewMode, setViewMode] = useState('timeline'); // 'timeline' or 'list'
    const [isEditing, setIsEditing] = useState(false);
    const [imageFile, setImageFile] = useState(null);

    const timelineRef = useRef(null);

    const fetchEvents = async () => {
        const response = await fetch("http://localhost:3001/events");
        const data = await response.json();
        setEvents(data);
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleAddEvent = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        let imageUrl = null;

        if (imageFile) {
            const imageFormData = new FormData();
            imageFormData.append("file", imageFile);
            const response = await fetch("http://localhost:3001/upload", {
                method: "POST",
                body: imageFormData,
            });
            const data = await response.json();
            imageUrl = data.path;
        }

        const newEvent = {
            date: parseInt(formData.get("date")),
            title: formData.get("title"),
            description: formData.get("description"),
            color: formData.get("color"),
            importance: parseInt(formData.get("importance")),
            image: imageUrl,
        };

        await fetch("http://localhost:3001/events", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newEvent),
        });

        fetchEvents();
        e.target.reset();
        setImageFile(null);
    };

    const handleUpdateEvent = async (e, id) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        let imageUrl = selectedEvent.image;

        if (imageFile) {
            const imageFormData = new FormData();
            imageFormData.append("file", imageFile);
            const response = await fetch("http://localhost:3001/upload", {
                method: "POST",
                body: imageFormData,
            });
            const data = await response.json();
            imageUrl = data.path;
        }

        const updatedEvent = {
            date: parseInt(formData.get("date")),
            title: formData.get("title"),
            description: formData.get("description"),
            color: formData.get("color"),
            importance: parseInt(formData.get("importance")),
            image: imageUrl,
        };

        await fetch(`http://localhost:3001/events/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedEvent),
        });

        fetchEvents();
        setSelectedEvent(null);
        setIsEditing(false);
        setImageFile(null);
    };

    const handleDeleteEvent = async (id) => {
        await fetch(`http://localhost:3001/events/${id}`, {
            method: "DELETE",
        });

        fetchEvents();
        setSelectedEvent(null);
    };


    // Filter events
    const filteredEvents = events.filter(event => {
        const matchesCategory = selectedCategory === 'All Events' || 
            event.title.includes(selectedCategory);
        const matchesSearch = !searchQuery || 
            event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Chat handler
    const handleSendMessage = async (message = chatInput) => {
        if (!message.trim() || isLoading) return;

        const userMessage = { role: 'user', content: message };
        setChatMessages([...chatMessages, userMessage]);
        setChatInput('');
        setIsLoading(true);

        try {
            const context = `You are an expert on the Archaix chronological timeline (5239 BCE to 2046 CE). Answer questions about Phoenix phenomena, Nemesis cataclysms, ancient floods, and historical cycles. Be concise and factual.`;
            const response = await fetch(`https://text.pollinations.ai/${encodeURIComponent(context + '\n\n' + message)}?model=openai`);
            const aiResponse = await response.text();
            
            setChatMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
        } catch (error) {
            setChatMessages(prev => [...prev, { 
                role: 'assistant', 
                content: 'Sorry, I encountered an error. Please try again.' 
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    // Timeline visualization
    const renderTimeline = () => {
        const timelineBounds = { min: -5239, max: 2046 };
        const totalYears = timelineBounds.max - timelineBounds.min;
        const containerWidth = 1200; // This is the fixed width for calculation, actual width might vary with overflow-x-auto
        
        // Calculate actual rendered width based on zoom
        const scaledContainerWidth = containerWidth * zoom;

        // Determine year intervals
        const yearInterval = 500; // Every 500 years
        const yearMarkers = [];
        for (let year = timelineBounds.min; year <= timelineBounds.max; year += yearInterval) {
            yearMarkers.push(year);
        }

        return (
            <div className="relative h-full w-full">
                {/* Timeline axis */}
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-gold/30" />
                
                {/* Year Markers */}
                {yearMarkers.map((year, i) => {
                    const x = ((year - timelineBounds.min) / totalYears) * scaledContainerWidth;
                    return (
                        <div
                            key={`year-${i}`}
                            className="absolute text-xs text-warm-white/70"
                            style={{
                                left: `${x}px`,
                                top: 'calc(50% + 10px)', // Position below the main axis
                                transform: 'translateX(-50%)',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            {formatDate(year)}
                            <div className="w-px h-2 bg-warm-white/50 mx-auto mt-1" /> {/* Small tick mark */}
                        </div>
                    );
                })}

                {/* Events */}
                {filteredEvents.map((event, i) => {
                    const x = ((event.date - timelineBounds.min) / totalYears) * scaledContainerWidth;
                    const size = 12 + (event.importance * 4);
                    
                    return (
                        <div
                            key={i}
                            className="absolute cursor-pointer hover:scale-125 transition-all duration-200"
                            style={{
                                left: `${x}px`,
                                top: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: `${size}px`,
                                height: `${size}px`,
                                backgroundColor: event.color,
                                borderRadius: '50%',
                                border: '2px solid #f5f5dc',
                                boxShadow: `0 0 ${size}px ${event.color}40`,
                                zIndex: event.importance
                            }}
                            onClick={() => setSelectedEvent(event)}
                            title={event.title}
                        />
                    );
                })}
            </div>
        );
    };

    return (
        <div className="min-h-screen flex flex-col bg-charcoal text-warm-white">
            {/* Header */}
            <header className="bg-charcoal-light border-b-2 border-gold p-4">
                <div className="mx-auto">
                    <h1 className="text-3xl font-serif font-bold text-gold">
                        ⏳ Archaix Chronological Chart
                    </h1>
                    <p className="text-sm text-warm-white/70 mt-1">
                        5239 BCE - 2046 CE: Phoenix Phenomena, Nemesis Cataclysms & Historical Cycles
                    </p>
                    <div className="flex gap-2 mt-3 text-xs">
                        <span className="bg-charcoal px-2 py-1 rounded">
                            {`📊 ${events.length} Events`}
                        </span>
                        <span className="bg-charcoal px-2 py-1 rounded">
                            {`🔥 ${events.filter(e => e.title.includes('Phoenix')).length} Phoenix Events`}
                        </span>
                        <span className="bg-charcoal px-2 py-1 rounded">
                            {`⚡ ${events.filter(e => e.title.includes('Nemesis')).length} Nemesis Events`}
                        </span>
                    </div>
                </div>
            </header>

            {/* Main content */}
            <div className="flex-1 flex w-full p-4 gap-4">
                {/* Left sidebar - Categories & Controls */}
                <div className="w-64 space-y-4">
                    <Card className="bg-charcoal-light">
                        <CardHeader>
                            <CardTitle className="text-gold">Filter Events</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {EVENT_CATEGORIES.map((cat, i) => 
                                <Button
                                    key={i}
                                    onClick={() => setSelectedCategory(cat.name)}
                                    variant={selectedCategory === cat.name ? 'default' : 'ghost'}
                                    className="w-full justify-start mb-1"
                                >
                                    {`${cat.emoji} ${cat.name}`}
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                    
                    <Card className="bg-charcoal-light">
                        <CardHeader>
                            <CardTitle className="text-gold">View Mode</CardTitle>
                        </CardHeader>
                        <CardContent className="flex gap-2">
                            <Button onClick={() => setViewMode('timeline')} variant={viewMode === 'timeline' ? 'default' : 'outline'} className="flex-1">
                                📈 Timeline
                            </Button>
                            <Button onClick={() => setViewMode('list')} variant={viewMode === 'list' ? 'default' : 'outline'} className="flex-1">
                                📋 List
                            </Button>
                        </CardContent>
                    </Card>

                    {viewMode === 'timeline' && (
                        <Card className="bg-charcoal-light">
                            <CardHeader>
                                <CardTitle className="text-gold">Zoom: {zoom.toFixed(1)}x</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Slider
                                    min={0.5}
                                    max={3}
                                    step={0.1}
                                    value={[zoom]}
                                    onValueChange={(value) => setZoom(value[0])}
                                />
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Center - Timeline or List View */}
                <div className="flex-1 bg-charcoal-light rounded-lg p-4">
                    <Input
                        type="text"
                        placeholder="Search events..."
                        className="w-full bg-charcoal border border-gold/30 rounded px-3 py-2 mb-4 text-warm-white"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    {viewMode === 'timeline' ? (
                        <div
                            ref={timelineRef}
                            className="relative overflow-x-auto flex items-center justify-center"
                            style={{ height: '500px' }}
                        >
                            {renderTimeline()}
                        </div>
                    ) : (
                        <div className="space-y-2 max-h-[500px] overflow-y-auto">
                            {filteredEvents
                                .sort((a, b) => a.date - b.date)
                                .map((event, i) => 
                                    <div
                                        key={i}
                                        className="p-4 bg-charcoal rounded hover:bg-charcoal/70 cursor-pointer border-l-4"
                                        style={{ borderColor: event.color }}
                                        onClick={() => setSelectedEvent(event)}
                                    >
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="font-mono text-xs text-gold mb-1">
                                                    {formatDate(event.date)}
                                                </div>
                                                <div className="font-bold">{event.title}</div>
                                                <div className="text-sm text-warm-white/70 mt-1">
                                                    {event.description}
                                                </div>
                                            </div>
                                            <div className="text-xl">
                                                {'★'.repeat(event.importance)}
                                            </div>
                                        </div>
                                    </div>
                                )
                            }
                        </div>
                    )}
                </div>

                {/* Right sidebar - Event Details & Chat */}
                <div className="w-80 bg-charcoal-light rounded-lg flex flex-col">
                    {selectedEvent ? (
                        <div className="p-4 border-b border-gold/30">
                            {isEditing ? (
                                <>
                                    <h3 className="font-bold text-lg mb-2 text-gold">Edit Event</h3>
                                    <form onSubmit={(e) => handleUpdateEvent(e, selectedEvent.id)}>
                                        <Input name="date" type="number" defaultValue={selectedEvent.date} required className="mb-2 bg-charcoal border-gold/30" />
                                        <Input name="title" defaultValue={selectedEvent.title} required className="mb-2 bg-charcoal border-gold/30" />
                                        <Input name="description" defaultValue={selectedEvent.description} required className="mb-2 bg-charcoal border-gold/30" />
                                        <div className="flex items-center mb-2">
                                            <label htmlFor="color" className="text-sm mr-2">Color:</label>
                                            <Input id="color" name="color" type="color" defaultValue={selectedEvent.color} required className="w-16 h-8 p-1 bg-charcoal border-gold/30" />
                                        </div>
                                        <Input name="importance" type="number" defaultValue={selectedEvent.importance} min="1" max="5" required className="mb-2 bg-charcoal border-gold/30" />
                                        <Input type="file" name="image" onChange={(e) => setImageFile(e.target.files[0])} className="mb-2" />
                                        <div className="flex gap-2">
                                            <Button type="submit" className="flex-1">Update Event</Button>
                                            <Button onClick={() => setIsEditing(false)} variant="ghost" className="flex-1">Cancel</Button>
                                        </div>
                                    </form>
                                </>
                            ) : (
                                <>
                                    {selectedEvent.image && <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-48 object-cover rounded-lg mb-4" />}
                                    <div 
                                        className="w-full h-2 rounded mb-3"
                                        style={{ backgroundColor: selectedEvent.color }}
                                    />
                                    <div className="font-mono text-sm text-gold mb-2">
                                        {formatDate(selectedEvent.date)}
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">
                                        {selectedEvent.title}
                                    </h3>
                                    <p className="text-sm text-warm-white/80 mb-3">
                                        {selectedEvent.description}
                                    </p>
                                    <div className="text-xl text-gold">
                                        {'★'.repeat(selectedEvent.importance) + '☆'.repeat(5 - selectedEvent.importance)}
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        <Button onClick={() => setIsEditing(true)} className="flex-1">Edit</Button>
                                        <Button onClick={() => handleDeleteEvent(selectedEvent.id)} variant="destructive" className="flex-1">Delete</Button>
                                    </div>
                                </>
                            )}
                            <Button
                                onClick={() => {
                                    setSelectedEvent(null);
                                    setIsEditing(false);
                                }}
                                variant="ghost"
                                className="text-xs text-warm-white/50 hover:text-gold mt-2"
                            >
                                ← Back
                            </Button>
                        </div>
                    ) : (
                        <div className="p-4 border-b border-gold/30">
                            <h3 className="font-bold text-lg mb-2 text-gold">Add New Event</h3>
                            <form onSubmit={handleAddEvent}>
                                <Input name="date" type="number" placeholder="Date (e.g., -5239)" required className="mb-2 bg-charcoal border-gold/30" />
                                <Input name="title" placeholder="Title" required className="mb-2 bg-charcoal border-gold/30" />
                                <Input name="description" placeholder="Description" required className="mb-2 bg-charcoal border-gold/30" />
                                <div className="flex items-center mb-2">
                                    <label htmlFor="color" className="text-sm mr-2">Color:</label>
                                    <Input id="color" name="color" type="color" defaultValue="#ff8c00" required className="w-16 h-8 p-1 bg-charcoal border-gold/30" />
                                </div>
                                <Input name="importance" type="number" placeholder="Importance (1-5)" min="1" max="5" required className="mb-2 bg-charcoal border-gold/30" />
                                <Input type="file" name="image" onChange={(e) => setImageFile(e.target.files[0])} className="mb-2" />
                                <Button type="submit" className="w-full">Add Event</Button>
                            </form>
                        </div>
                    )}

                    {/* Chat interface */}
                    <div className="flex-1 flex flex-col">
                        <div className="px-4 py-2 border-b border-gold/30">
                            <h3 className="font-bold text-sm text-gold">🤖 AI Historian</h3>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {chatMessages.map((msg, i) => 
                                <div
                                    key={i}
                                    className={`p-3 rounded text-sm ${msg.role === 'user' ? 'bg-gold/20 ml-8' : 'bg-charcoal mr-8'}`}
                                >
                                    <div className="text-xs text-warm-white/50 mb-1">
                                        {msg.role === 'user' ? 'You' : 'AI'}
                                    </div>
                                    <div className="whitespace-pre-wrap">{msg.content}</div>
                                </div>
                            )}
                            {isLoading && (
                                <div className="text-center text-warm-white/50 text-sm">
                                    ⏳ Thinking...
                                </div>
                            )}
                        </div>
                        
                        <div className="p-4 border-t border-gold/30">
                            <div className="flex flex-wrap gap-2 mb-3">
                                {CHAT_TEMPLATES.map((template, i) =>
                                    <Button
                                        key={i}
                                        onClick={() => handleSendMessage(template.text)}
                                        variant="outline"
                                        className="text-xs"
                                    >
                                        {template.emoji}
                                    </Button>
                                )}
                            </div>
                            <div className="flex gap-2">
                                <Input
                                    type="text"
                                    placeholder="Ask about any event..."
                                    className="flex-1 bg-charcoal border border-gold/30 rounded px-3 py-2 text-sm text-warm-white"
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                    disabled={isLoading}
                                />
                                <Button
                                    onClick={() => handleSendMessage()}
                                    disabled={isLoading}
                                    className="font-bold"
                                >
                                    →
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-charcoal-light border-t border-gold/30 p-4 text-center text-sm">
                <a
                    href="https://berrry.app"
                    target="_blank"
                    className="text-gold hover:text-gold/80"
                >
                    Powered by 🍓 Berrry Computer
                </a>
            </footer>
        </div>
    );
}

export default App;