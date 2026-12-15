import DestinationCard from "@/components/ui/DestinationCard";

const DestinationsPage = async () => {
    const res = await fetch('http://localhost:5000/destinations', { cache: 'no-store' });

    if (!res.ok) {
        throw new Error(`Failed to load destinations: ${res.status}`);
    }

    const destinations = await res.json();

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold mb-6">Explore All Destination</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {destinations.map(destination => (
                    <DestinationCard key={destination._id} destination={destination} />
                ))}
            </div>
        </div>
    );
};

export default DestinationsPage;