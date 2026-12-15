"use client";

import {
    Button,

    Input,
    Label,
    Modal,
    Surface,
    TextField,
    useOverlayState,
} from "@heroui/react";
import { BiEdit } from "react-icons/bi";
import { FieldError, ListBox, Select, TextArea, Card } from '@heroui/react';
import { updateDestination } from "@/app/lib/action";

export function EditModal({ destination }) {
    const {
        _id,
        destinationName,
        country,
        category,
        price,
        duration,
        imageUrl,
        description,
        departureDate,
    } = destination;
    const state = useOverlayState();
    const fieldClass = "rounded-2xl";
    // const onSubmit = async (e) => {
    //     e.preventDefault();
    //     const formData = new FormData(e.currentTarget);
    //     const destination = Object.fromEntries(formData.entries())
    //     console.log(destination);
    //     const updateWithId = updateDestination.bind(null, _id);
    // };
    const onSubmit = async (e) => {
        e.preventDefault();
        await updateWithId(new FormData(e.currentTarget));
        state.close();
    };

    const updateWithId = updateDestination.bind(null, _id);


    return (
        <Modal state={state}>
            <Button variant="secondary">Edit <BiEdit /></Button>
            <Modal.Backdrop>
                <Modal.Container placement="auto">
                    <Modal.Dialog className="sm:max-w-2xl">
                        <Modal.CloseTrigger />
                        <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                            <BiEdit className="size-5" />
                        </Modal.Icon>
                        <Modal.Body className="p-6">
                            <Surface variant="default">
                                <Card className='overflow-hidden rounded-3xl border border-gray-100 bg-white p-0 shadow-[0_30px_60px_-20px_rgba(21,161,191,0.25)]'>
                                    <form
                                        onSubmit={onSubmit}
                                        action={updateWithId}
                                        className='space-y-8 p-8 md:p-10'
                                    >
                                        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>

                                            {/* Destination Name */}
                                            <div className='md:col-span-2'>
                                                <TextField defaultValue={destinationName} name="destinationName" isRequired className='w-full'>
                                                    <Label className='mb-2 block text-sm font-semibold text-gray-700'>Destination Name</Label>
                                                    <Input placeholder="Bali Paradise" className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`} />
                                                    <FieldError className='mt-1 text-sm text-red-500' />
                                                </TextField>
                                            </div>

                                            {/* Country */}
                                            <TextField defaultValue={country} name="country" isRequired className='w-full'>
                                                <Label className='mb-2 block text-sm font-semibold text-gray-700'>Country</Label>
                                                <Input placeholder="Indonesia" className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`} />
                                                <FieldError className='mt-1 text-sm text-red-500' />
                                            </TextField>

                                            {/* Category */}
                                            <div>
                                                <Select
                                                    name="category"
                                                    isRequired
                                                    className="w-full"
                                                    placeholder="Select category"
                                                    defaultValue={category}
                                                >
                                                    <Label className='mb-2 block text-sm font-semibold text-gray-700'>Category</Label>
                                                    <Select.Trigger className={`${fieldClass} w-full border border-gray-200 bg-gray-50 px-4 py-3 hover:border-[#15A1BF]`}>
                                                        <Select.Value />
                                                        <Select.Indicator />
                                                    </Select.Trigger>
                                                    <Select.Popover className='rounded-2xl shadow-xl'>
                                                        <ListBox>
                                                            <ListBox.Item id="Beach" textValue="Beach">
                                                                Beach
                                                                <ListBox.ItemIndicator />
                                                            </ListBox.Item>
                                                            <ListBox.Item id="Mountain" textValue="Mountain">
                                                                Mountain
                                                                <ListBox.ItemIndicator />
                                                            </ListBox.Item>
                                                            <ListBox.Item id="City" textValue="City">
                                                                City
                                                                <ListBox.ItemIndicator />
                                                            </ListBox.Item>
                                                            <ListBox.Item id="Adventure" textValue="Adventure">
                                                                Adventure
                                                                <ListBox.ItemIndicator />
                                                            </ListBox.Item>
                                                            <ListBox.Item id="Cultural" textValue="Cultural">
                                                                Cultural
                                                                <ListBox.ItemIndicator />
                                                            </ListBox.Item>
                                                            <ListBox.Item id="Luxury" textValue="Luxury">
                                                                Luxury
                                                                <ListBox.ItemIndicator />
                                                            </ListBox.Item>
                                                        </ListBox>
                                                    </Select.Popover>
                                                </Select>
                                            </div>

                                            {/* Price */}
                                            <TextField defaultValue={price} name="price" type="number" isRequired className='w-full'>
                                                <Label className='mb-2 block text-sm font-semibold text-gray-700'>Price (USD)</Label>
                                                <Input
                                                    type="number"
                                                    placeholder="1299"
                                                    className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`}
                                                />
                                                <FieldError className='mt-1 text-sm text-red-500' />
                                            </TextField>

                                            {/* Duration */}
                                            <TextField defaultValue={duration} name="duration" isRequired className='w-full'>
                                                <Label className='mb-2 block text-sm font-semibold text-gray-700'>Duration</Label>
                                                <Input
                                                    placeholder="7 Days / 6 Nights"
                                                    className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`}
                                                />
                                                <FieldError className='mt-1 text-sm text-red-500' />
                                            </TextField>

                                            {/* Departure Date */}
                                            <div className='md:col-span-2'>
                                                <TextField defaultValue={departureDate} name="departureDate" type="date" isRequired className='w-full'>
                                                    <Label className='mb-2 block text-sm font-semibold text-gray-700'>Departure Date</Label>
                                                    <Input type="date" className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`} />
                                                    <FieldError className='mt-1 text-sm text-red-500' />
                                                </TextField>
                                            </div>

                                            {/* Image URL */}
                                            <div className='md:col-span-2'>
                                                <TextField defaultValue={imageUrl} name="imageUrl" isRequired className='w-full'>
                                                    <Label className='mb-2 block text-sm font-semibold text-gray-700'>Image URL</Label>
                                                    <Input
                                                        type="url"
                                                        placeholder="https://example.com/bali-paradise.jpg"
                                                        className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`}
                                                    />
                                                    <FieldError className='mt-1 text-sm text-red-500' />
                                                </TextField>
                                            </div>

                                            {/* Description */}
                                            <div className='md:col-span-2'>
                                                <TextField defaultValue={description} name="description" isRequired className='w-full'>
                                                    <Label className='mb-2 block text-sm font-semibold text-gray-700'>Description</Label>
                                                    <TextArea
                                                        placeholder="Describe the travel experience..."
                                                        rows={5}
                                                        className='w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100'
                                                    />
                                                    <FieldError className='mt-1 text-sm text-red-500' />
                                                </TextField>
                                            </div>
                                        </div>

                                        {/* Submit */}
                                        <Button
                                            type="submit"
                                            variant="outline"
                                            slot="close"
                                            className='group w-full rounded-2xl border-0 bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] py-4 text-base font-bold text-white shadow-lg shadow-cyan-300/50 transition hover:-translate-y-0.5 hover:shadow-cyan-400/70 active:scale-[0.98]'
                                        >
                                            Save
                                        </Button>
                                    </form>
                                </Card>
                            </Surface>
                        </Modal.Body>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}