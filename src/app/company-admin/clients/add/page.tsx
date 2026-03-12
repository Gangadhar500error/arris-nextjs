'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuBuilding2,
    LuUser,
    LuMail,
    LuPhone,
    LuMapPin,
    LuCalendar,
    LuX,
    LuPlus,
    LuHardHat,
    LuCreditCard,
    LuFileText
} from 'react-icons/lu';

export default function AddClient() {
    const [formData, setFormData] = useState({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        gstNumber: '',
        panNumber: '',
        website: '',
        status: 'Active',
        joinDate: '',
        industry: '',
        companySize: '',
        annualRevenue: '',
        notes: '',
        projects: [{ name: '', value: '', status: 'planning' }],
        documents: [{ name: '', type: '', uploadDate: '', file: null as File | null }],
        billingAddress: '',
        shippingAddress: '',
        paymentTerms: '30 days',
        creditLimit: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const addProject = () => {
        setFormData(prev => ({
            ...prev,
            projects: [...prev.projects, { name: '', value: '', status: 'planning' }]
        }));
    };

    const updateProject = (index: number, field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            projects: prev.projects.map((project, i) => 
                i === index ? { ...project, [field]: value } : project
            )
        }));
    };

    const removeProject = (index: number) => {
        setFormData(prev => ({
            ...prev,
            projects: prev.projects.filter((_, i) => i !== index)
        }));
    };

    const addDocument = () => {
        setFormData(prev => ({
            ...prev,
            documents: [...prev.documents, { name: '', type: '', uploadDate: '', file: null as File | null }]
        }));
    };

    const updateDocument = (index: number, field: string, value: string | File) => {
        setFormData(prev => ({
            ...prev,
            documents: prev.documents.map((doc, i) => 
                i === index ? { ...doc, [field]: value } : doc
            )
        }));
    };

    const removeDocument = (index: number) => {
        setFormData(prev => ({
            ...prev,
            documents: prev.documents.filter((_, i) => i !== index)
        }));
    };

    const handleFileUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            updateDocument(index, 'file', e.target.files[0]);
            updateDocument(index, 'uploadDate', new Date().toISOString().split('T')[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Adding client:', formData);
        // Handle client creation logic here
    };

    return (
        <div>
            <PageHeader
                title="Add Client"
                subtitle="Add a new client to your construction business"
                actions={
                    <Button variant="outline">
                        <LuX className="mr-2" /> Cancel
                    </Button>
                }
            />

            <div className="max-w-5xl mx-auto">
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Basic Information */}
                        <Card className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <LuBuilding2 className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Basic Information</h3>
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Company Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        value={formData.companyName}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Enter company name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Contact Person *
                                    </label>
                                    <input
                                        type="text"
                                        name="contactPerson"
                                        value={formData.contactPerson}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Enter contact person name"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Enter email address"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Phone *
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Enter phone number"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Website
                                    </label>
                                    <input
                                        type="url"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Enter website URL"
                                    />
                                </div>
                            </div>
                        </Card>

                        {/* Address Information */}
                        <Card className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <LuMapPin className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Address Information</h3>
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Address *
                                    </label>
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        required
                                        rows={3}
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Enter complete address"
                                    />
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            City *
                                        </label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Enter city"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            State *
                                        </label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={formData.state}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Enter state"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Pincode *
                                        </label>
                                        <input
                                            type="text"
                                            name="pincode"
                                            value={formData.pincode}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Enter pincode"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Business Details */}
                        <Card className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <LuBuilding2 className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Business Details</h3>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            GST Number
                                        </label>
                                        <input
                                            type="text"
                                            name="gstNumber"
                                            value={formData.gstNumber}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Enter GST number"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            PAN Number
                                        </label>
                                        <input
                                            type="text"
                                            name="panNumber"
                                            value={formData.panNumber}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Enter PAN number"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Industry
                                        </label>
                                        <select
                                            name="industry"
                                            value={formData.industry}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        >
                                            <option value="">Select Industry</option>
                                            <option value="Real Estate">Real Estate</option>
                                            <option value="Construction">Construction</option>
                                            <option value="Infrastructure">Infrastructure</option>
                                            <option value="Hospitality">Hospitality</option>
                                            <option value="Retail">Retail</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Company Size
                                        </label>
                                        <select
                                            name="companySize"
                                            value={formData.companySize}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        >
                                            <option value="">Select Size</option>
                                            <option value="Small (1-10)">Small (1-10)</option>
                                            <option value="Medium (11-50)">Medium (11-50)</option>
                                            <option value="Large (51-200)">Large (51-200)</option>
                                            <option value="Enterprise (200+)">Enterprise (200+)</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Annual Revenue
                                    </label>
                                    <input
                                        type="text"
                                        name="annualRevenue"
                                        value={formData.annualRevenue}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="e.g., ₹50Cr"
                                    />
                                </div>
                            </div>
                        </Card>

                        {/* Client Status */}
                        <Card className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <LuCalendar className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Client Status</h3>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Status *
                                        </label>
                                        <select
                                            name="status"
                                            value={formData.status}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        >
                                            <option value="Active">Active</option>
                                            <option value="Inactive">Inactive</option>
                                            <option value="Pending">Pending</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Join Date *
                                        </label>
                                        <input
                                            type="date"
                                            name="joinDate"
                                            value={formData.joinDate}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Notes
                                    </label>
                                    <textarea
                                        name="notes"
                                        value={formData.notes}
                                        onChange={handleInputChange}
                                        rows={4}
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Enter any additional notes about the client"
                                    />
                                </div>
                            </div>
                        </Card>

                        {/* Initial Projects */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <LuHardHat className="text-blue-600" size={20} />
                                    <h3 className="text-lg font-semibold text-slate-800">Initial Projects</h3>
                                </div>
                                <Button type="button" variant="outline" onClick={addProject}>
                                    <LuPlus className="mr-2" /> Add Project
                                </Button>
                            </div>
                            
                            <div className="space-y-3">
                                {formData.projects.map((project, index) => (
                                    <div key={index} className="grid grid-cols-4 gap-2">
                                        <input
                                            type="text"
                                            value={project.name}
                                            onChange={(e) => updateProject(index, 'name', e.target.value)}
                                            className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                            placeholder="Project name"
                                        />
                                        <input
                                            type="text"
                                            value={project.value}
                                            onChange={(e) => updateProject(index, 'value', e.target.value)}
                                            className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                            placeholder="Value (e.g., ₹5Cr)"
                                        />
                                        <select
                                            value={project.status}
                                            onChange={(e) => updateProject(index, 'status', e.target.value)}
                                            className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                        >
                                            <option value="planning">Planning</option>
                                            <option value="in-progress">In Progress</option>
                                            <option value="completed">Completed</option>
                                        </select>
                                        {formData.projects.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                onClick={() => removeProject(index)}
                                                className="text-red-600"
                                            >
                                                <LuX size={16} />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Documents */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <LuFileText className="text-blue-600" size={20} />
                                    <h3 className="text-lg font-semibold text-slate-800">Documents</h3>
                                </div>
                                <Button type="button" variant="outline" onClick={addDocument}>
                                    <LuPlus className="mr-2" /> Add Document
                                </Button>
                            </div>
                            
                            <div className="space-y-3">
                                {formData.documents.map((doc, index) => (
                                    <div key={index} className="grid grid-cols-4 gap-2 p-3 bg-slate-50 rounded-lg">
                                        <input
                                            type="text"
                                            value={doc.name}
                                            onChange={(e) => updateDocument(index, 'name', e.target.value)}
                                            className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                            placeholder="Document name"
                                        />
                                        <select
                                            value={doc.type}
                                            onChange={(e) => updateDocument(index, 'type', e.target.value)}
                                            className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                        >
                                            <option value="">Select Type</option>
                                            <option value="Contract">Contract</option>
                                            <option value="Agreement">Agreement</option>
                                            <option value="Proposal">Proposal</option>
                                            <option value="Certificate">Certificate</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="file"
                                                onChange={(e) => handleFileUpload(index, e)}
                                                className="hidden"
                                                id={`file-upload-${index}`}
                                            />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => document.getElementById(`file-upload-${index}`)?.click()}
                                            >
                                                Choose File
                                            </Button>
                                            {doc.file && (
                                                <span className="text-xs text-slate-600 truncate max-w-[100px]">
                                                    {doc.file.name}
                                                </span>
                                            )}
                                        </div>
                                        {formData.documents.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                onClick={() => removeDocument(index)}
                                                className="text-red-600"
                                            >
                                                <LuX size={16} />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-4 mt-8">
                        <Button variant="outline" type="button">
                            <LuX className="mr-2" /> Cancel
                        </Button>
                        <Button type="submit">
                            <LuPlus className="mr-2" /> Add Client
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
