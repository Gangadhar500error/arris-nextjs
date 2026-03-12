'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuCalendar,
    LuUser,
    LuHardHat,
    LuPlus,
    LuX,
    LuCamera,
    LuMapPin,
    LuThermometer,
    LuCloud,
    LuCheck,
    LuTriangle,
    LuPackage,
    LuClock,
    LuUpload,
    LuTrash2,
    LuFileText
} from 'react-icons/lu';

export default function CreateSiteReport() {
    const [formData, setFormData] = useState({
        date: '',
        engineer: '',
        project: '',
        location: '',
        weather: '',
        temperature: '',
        workCompleted: [''],
        materialsUsed: [{ name: '', quantity: '', unit: '' }],
        issues: [{ type: 'minor', description: '', resolved: false }],
        photos: [] as File[],
        teamPresent: '',
        workHours: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const addWorkCompleted = () => {
        setFormData(prev => ({
            ...prev,
            workCompleted: [...prev.workCompleted, '']
        }));
    };

    const updateWorkCompleted = (index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            workCompleted: prev.workCompleted.map((item, i) => i === index ? value : item)
        }));
    };

    const removeWorkCompleted = (index: number) => {
        setFormData(prev => ({
            ...prev,
            workCompleted: prev.workCompleted.filter((_, i) => i !== index)
        }));
    };

    const addMaterial = () => {
        setFormData(prev => ({
            ...prev,
            materialsUsed: [...prev.materialsUsed, { name: '', quantity: '', unit: '' }]
        }));
    };

    const updateMaterial = (index: number, field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            materialsUsed: prev.materialsUsed.map((item, i) => 
                i === index ? { ...item, [field]: value } : item
            )
        }));
    };

    const removeMaterial = (index: number) => {
        setFormData(prev => ({
            ...prev,
            materialsUsed: prev.materialsUsed.filter((_, i) => i !== index)
        }));
    };

    const addIssue = () => {
        setFormData(prev => ({
            ...prev,
            issues: [...prev.issues, { type: 'minor', description: '', resolved: false }]
        }));
    };

    const updateIssue = (index: number, field: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            issues: prev.issues.map((item, i) => 
                i === index ? { ...item, [field]: value } : item
            )
        }));
    };

    const removeIssue = (index: number) => {
        setFormData(prev => ({
            ...prev,
            issues: prev.issues.filter((_, i) => i !== index)
        }));
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFormData(prev => ({
                ...prev,
                photos: [...prev.photos, ...Array.from(e.target.files!)]
            }));
        }
    };

    const removePhoto = (index: number) => {
        setFormData(prev => ({
            ...prev,
            photos: prev.photos.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Creating site report:', formData);
        // Handle report creation logic here
    };

    return (
        <div>
            <PageHeader
                title="Create Site Report"
                subtitle="Submit daily progress report from construction site"
                actions={
                    <Button variant="outline">
                        <LuX className="mr-2" /> Cancel
                    </Button>
                }
            />

            <div className="max-w-4xl mx-auto">
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Basic Information */}
                        <Card className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <LuFileText className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Basic Information</h3>
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Report Date *
                                    </label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Engineer Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="engineer"
                                        value={formData.engineer}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Enter engineer name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Project *
                                    </label>
                                    <select
                                        name="project"
                                        value={formData.project}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                    >
                                        <option value="">Select Project</option>
                                        <option value="Skyline Tower Phase 2">Skyline Tower Phase 2</option>
                                        <option value="Riverside Complex">Riverside Complex</option>
                                        <option value="Tech Park Expansion">Tech Park Expansion</option>
                                        <option value="Green Valley Residences">Green Valley Residences</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Location *
                                    </label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Enter site location"
                                    />
                                </div>
                            </div>
                        </Card>

                        {/* Site Conditions */}
                        <Card className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <LuCloud className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Site Conditions</h3>
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Weather Conditions *
                                    </label>
                                    <select
                                        name="weather"
                                        value={formData.weather}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                    >
                                        <option value="">Select Weather</option>
                                        <option value="Clear">Clear</option>
                                        <option value="Partly Cloudy">Partly Cloudy</option>
                                        <option value="Cloudy">Cloudy</option>
                                        <option value="Rainy">Rainy</option>
                                        <option value="Stormy">Stormy</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Temperature *
                                    </label>
                                    <input
                                        type="text"
                                        name="temperature"
                                        value={formData.temperature}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="e.g., 28°C"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Team Present *
                                        </label>
                                        <input
                                            type="number"
                                            name="teamPresent"
                                            value={formData.teamPresent}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Number of workers"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Work Hours *
                                        </label>
                                        <input
                                            type="number"
                                            name="workHours"
                                            value={formData.workHours}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Hours worked"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Work Completed */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <LuCheck className="text-green-600" size={20} />
                                    <h3 className="text-lg font-semibold text-slate-800">Work Completed</h3>
                                </div>
                                <Button type="button" variant="outline" onClick={addWorkCompleted}>
                                    <LuPlus className="mr-2" /> Add Work Item
                                </Button>
                            </div>
                            
                            <div className="space-y-3">
                                {formData.workCompleted.map((work, index) => (
                                    <div key={index} className="flex gap-2">
                                        <input
                                            type="text"
                                            value={work}
                                            onChange={(e) => updateWorkCompleted(index, e.target.value)}
                                            className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Describe work completed"
                                        />
                                        {formData.workCompleted.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                onClick={() => removeWorkCompleted(index)}
                                                className="text-red-600"
                                            >
                                                <LuTrash2 size={16} />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Materials Used */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <LuPackage className="text-orange-600" size={20} />
                                    <h3 className="text-lg font-semibold text-slate-800">Materials Used</h3>
                                </div>
                                <Button type="button" variant="outline" onClick={addMaterial}>
                                    <LuPlus className="mr-2" /> Add Material
                                </Button>
                            </div>
                            
                            <div className="space-y-3">
                                {formData.materialsUsed.map((material, index) => (
                                    <div key={index} className="grid grid-cols-12 gap-2">
                                        <input
                                            type="text"
                                            value={material.name}
                                            onChange={(e) => updateMaterial(index, 'name', e.target.value)}
                                            className="col-span-5 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Material name"
                                        />
                                        <input
                                            type="text"
                                            value={material.quantity}
                                            onChange={(e) => updateMaterial(index, 'quantity', e.target.value)}
                                            className="col-span-3 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Quantity"
                                        />
                                        <input
                                            type="text"
                                            value={material.unit}
                                            onChange={(e) => updateMaterial(index, 'unit', e.target.value)}
                                            className="col-span-3 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Unit"
                                        />
                                        {formData.materialsUsed.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                onClick={() => removeMaterial(index)}
                                                className="text-red-600"
                                            >
                                                <LuTrash2 size={16} />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Issues */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <LuTriangle className="text-red-600" size={20} />
                                    <h3 className="text-lg font-semibold text-slate-800">Issues & Challenges</h3>
                                </div>
                                <Button type="button" variant="outline" onClick={addIssue}>
                                    <LuPlus className="mr-2" /> Add Issue
                                </Button>
                            </div>
                            
                            <div className="space-y-3">
                                {formData.issues.map((issue, index) => (
                                    <div key={index} className="p-4 bg-slate-50 rounded-lg">
                                        <div className="grid grid-cols-12 gap-2 mb-2">
                                            <select
                                                value={issue.type}
                                                onChange={(e) => updateIssue(index, 'type', e.target.value)}
                                                className="col-span-3 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                            >
                                                <option value="minor">Minor</option>
                                                <option value="major">Major</option>
                                                <option value="safety">Safety</option>
                                                <option value="weather">Weather</option>
                                            </select>
                                            <input
                                                type="text"
                                                value={issue.description}
                                                onChange={(e) => updateIssue(index, 'description', e.target.value)}
                                                className="col-span-7 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                                placeholder="Describe the issue"
                                            />
                                            <div className="col-span-1 flex items-center">
                                                <label className="flex items-center gap-2 text-sm">
                                                    <input
                                                        type="checkbox"
                                                        checked={issue.resolved}
                                                        onChange={(e) => updateIssue(index, 'resolved', e.target.checked)}
                                                        className="rounded"
                                                    />
                                                    Resolved
                                                </label>
                                            </div>
                                            {formData.issues.length > 1 && (
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    onClick={() => removeIssue(index)}
                                                    className="text-red-600"
                                                >
                                                    <LuTrash2 size={16} />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Site Photos */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center gap-2 mb-6">
                                <LuCamera className="text-purple-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Site Photos</h3>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
                                    <LuCamera size={48} className="text-slate-400 mx-auto mb-4" />
                                    <p className="text-slate-600 mb-4">Upload site photos</p>
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handlePhotoUpload}
                                        className="hidden"
                                        id="photo-upload"
                                    />
                                    <Button type="button" variant="outline" onClick={() => document.getElementById('photo-upload')?.click()}>
                                        <LuUpload className="mr-2" /> Choose Photos
                                    </Button>
                                </div>
                                
                                {formData.photos.length > 0 && (
                                    <div className="grid grid-cols-4 gap-4">
                                        {formData.photos.map((photo, index) => (
                                            <div key={index} className="relative group">
                                                <img
                                                    src={URL.createObjectURL(photo)}
                                                    alt={`Site photo ${index + 1}`}
                                                    className="w-full h-24 object-cover rounded-lg"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    onClick={() => removePhoto(index)}
                                                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <LuX size={12} />
                                                </Button>
                                                <p className="text-xs text-slate-500 mt-1 truncate">{photo.name}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </Card>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-4 mt-8">
                        <Button variant="outline" type="button">
                            <LuX className="mr-2" /> Cancel
                        </Button>
                        <Button type="submit">
                            <LuCheck className="mr-2" /> Submit Report
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
