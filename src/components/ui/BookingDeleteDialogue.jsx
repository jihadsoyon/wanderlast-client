"use client";

import { authClient } from "@/app/lib/auth-client";
import { AlertDialog, Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MdOutlineDeleteOutline } from "react-icons/md";

const BookingDeleteDialogue = ({ booking }) => {
    const { _id, destinationName } = booking;
    const router = useRouter();
    const [loading, setLoading] = useState(false);




    const handleDeleteBooking = async () => {

        const { data: tokendata } = await authClient.token()
        console.log(tokendata);

        setLoading(true);

        const res = await fetch(`http://localhost:5000/bookings/${_id}`, {
            method: "DELETE",
            headers: {
                authorization: `Bearer ${tokendata?.token}`
            }
        });

        setLoading(false);

        if (!res.ok) {
            console.error("Booking delete failed:", res.status);
            return;
        }

        const data = await res.json();
        console.log(data);

        if (data.deletedCount > 0) {
            router.refresh();
        }
    };

    return (
        <AlertDialog>
            <Button
                type="button"
                className="flex items-center gap-2 rounded-full border border-rose-200 bg-white px-5 py-2.5 text-sm font-bold text-rose-500 transition hover:bg-rose-500 hover:text-white"
            >
                <MdOutlineDeleteOutline /> Cancel
            </Button>

            <AlertDialog.Backdrop>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-[400px]">
                        <AlertDialog.CloseTrigger />
                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>Cancel this booking?</AlertDialog.Heading>
                        </AlertDialog.Header>
                        <AlertDialog.Body>
                            <p>
                                This will cancel your booking for <strong>{destinationName}</strong>.
                                This action cannot be undone.
                            </p>
                        </AlertDialog.Body>
                        <AlertDialog.Footer>
                            <Button slot="close" variant="tertiary">
                                Back
                            </Button>
                            <Button
                                slot="close"
                                variant="danger"
                                onClick={handleDeleteBooking}
                                isDisabled={loading}
                            >
                                {loading ? "Cancelling..." : "Cancel booking"}
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
};

export default BookingDeleteDialogue;