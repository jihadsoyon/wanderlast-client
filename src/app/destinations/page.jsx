import DestinationCard from "@/components/ui/DestinationCard";


const DestiantionsPage = async () => {
    const res = await fetch('http://localhost:5000/destination');
    const destinations = await res.json();

    return (
        <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-3xl font-bold my-6">Explore All Destination</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {destinations.map(destination => (
                    <DestinationCard key={destination._id} destination={destination} />
                ))}
            </div>
        </div>

    );
};

export default DestiantionsPage;