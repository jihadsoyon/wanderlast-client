"use client"

import { FieldError, Input, Label, ListBox, TextField, Select, TextArea, Button, Card } from '@heroui/react';
import React from 'react';

const AddDestinationPage = () => {
    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const destination = Object.fromEntries(formData.entries())
        console.log(destination);

        const res = await fetch('http://localhost:5000/destinations', {
            method: "POST",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(destination)
        })
        const data = await res.json();
        console.log(data);
    }

    const fieldClass = "rounded-2xl";

    return (
        <div className='min-h-[calc(100vh-200px)] bg-gradient-to-br from-cyan-50 via-white to-sky-50 px-4 py-12'>
            <div className='mx-auto max-w-3xl'>

                {/* Page header */}
                <div className='mb-8 text-center'>
                    <p className='text-xs font-bold uppercase tracking-[0.3em] text-[#15A1BF]'>Admin</p>
                    <h1 className='mt-2 text-4xl font-black tracking-tight text-gray-900'>Add Destination</h1>
                    <p className='mt-2 text-gray-500'>Fill in the details below to publish a new travel destination.</p>
                </div>

                <Card className='overflow-hidden rounded-3xl border border-gray-100 bg-white p-0 shadow-[0_30px_60px_-20px_rgba(21,161,191,0.25)]'>
                    <form
                        onSubmit={onSubmit}
                        className='space-y-8 p-8 md:p-10'
                    >
                        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>

                            {/* Destination Name */}
                            <div className='md:col-span-2'>
                                <TextField name="destinationName" isRequired className='w-full'>
                                    <Label className='mb-2 block text-sm font-semibold text-gray-700'>Destination Name</Label>
                                    <Input placeholder="Bali Paradise" className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`} />
                                    <FieldError className='mt-1 text-sm text-red-500' />
                                </TextField>
                            </div>

                            {/* Country */}
                            <TextField name="country" isRequired className='w-full'>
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
                            <TextField name="price" type="number" isRequired className='w-full'>
                                <Label className='mb-2 block text-sm font-semibold text-gray-700'>Price (USD)</Label>
                                <Input
                                    type="number"
                                    placeholder="1299"
                                    className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`}
                                />
                                <FieldError className='mt-1 text-sm text-red-500' />
                            </TextField>

                            {/* Duration */}
                            <TextField name="duration" isRequired className='w-full'>
                                <Label className='mb-2 block text-sm font-semibold text-gray-700'>Duration</Label>
                                <Input
                                    placeholder="7 Days / 6 Nights"
                                    className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`}
                                />
                                <FieldError className='mt-1 text-sm text-red-500' />
                            </TextField>

                            {/* Departure Date */}
                            <div className='md:col-span-2'>
                                <TextField name="departureDate" type="date" isRequired className='w-full'>
                                    <Label className='mb-2 block text-sm font-semibold text-gray-700'>Departure Date</Label>
                                    <Input type="date" className={`${fieldClass} w-full border-gray-200 bg-gray-50 px-4 py-3 focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100`} />
                                    <FieldError className='mt-1 text-sm text-red-500' />
                                </TextField>
                            </div>

                            {/* Image URL */}
                            <div className='md:col-span-2'>
                                <TextField name="imageUrl" isRequired className='w-full'>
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
                                <TextField name="description" isRequired className='w-full'>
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
                            className='group w-full rounded-2xl border-0 bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] py-4 text-base font-bold text-white shadow-lg shadow-cyan-300/50 transition hover:-translate-y-0.5 hover:shadow-cyan-400/70 active:scale-[0.98]'
                        >
                            Add Destination
                        </Button>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default AddDestinationPage;