"use client";

import { AlertDialog, Button } from "@heroui/react";
import { redirect } from "next/navigation";
import { ImBin } from "react-icons/im";

export function DeleteDialogue({ destination }) {
    const { _id, destinationName } = destination;


    const handleDelete = async () => {
        const res = await fetch(`http://localhost:5000/destinations/${_id}`, {
            method: "DELETE",
            headers: {
                "content-type": "application/json"
            }    
        });
        const data = await res.json();
        console.log(data);
        redirect('/destinations')
    }

    return (
        <AlertDialog>
            <Button className={'text-red-400'} variant="outline"><ImBin />Cancel</Button>
            <AlertDialog.Backdrop>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-[400px]">
                        <AlertDialog.CloseTrigger />
                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>Delete project permanently?</AlertDialog.Heading>
                        </AlertDialog.Header>
                        <AlertDialog.Body>
                            <p>
                                This will permanently delete <strong>{destinationName}</strong> and all of its
                                data. This action cannot be undone.
                            </p>
                        </AlertDialog.Body>
                        <AlertDialog.Footer>
                            <Button slot="close" variant="tertiary">
                                Cancel
                            </Button>
                            <Button slot="close" onClick={handleDelete} variant="danger">
                                Delete Project
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
}