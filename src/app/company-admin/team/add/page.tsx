'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuUser,
    LuMail,
    LuPhone,
    LuMapPin,
    LuCalendar,
    LuBriefcase,
    LuHardHat,
    LuUserCheck,
    LuUsers,
    LuBuilding2,
    LuX,
    LuPlus,
    LuUpload,
    LuCamera
} from 'react-icons/lu';

export default function AddTeamMember() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        role: '',
        department: '',
        status: 'Active',
        joinDate: '',
        experience: '',
        location: '',
        address: '',
        emergencyContact: '',
        emergencyPhone: '',
        skills: [''],
        certifications: [{ name: '', issuedDate: '', expiryDate: '' }],
        projects: [],
        profilePhoto: null as File | null
    });

    const roles = [
        'Project Manager',
        'Site Engineer', 
        'Safety Officer',
        'Supervisor',
        'Admin Staff'
    ];

    const departments = [
        'Management',
        'Engineering',
        'Safety',
        'Operations',
        'Administration'
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const addSkill = () => {
        setFormData(prev => ({
            ...prev,
            skills: [...prev.skills, '']
        }));
    };

    const updateSkill = (index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.map((skill, i) => i === index ? value : skill)
        }));
    };

    const removeSkill = (index: number) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter((_, i) => i !== index)
        }));
    };

    const addCertification = () => {
        setFormData(prev => ({
            ...prev,
            certifications: [...prev.certifications, { name: '', issuedDate: '', expiryDate: '' }]
        }));
    };

    const updateCertification = (index: number, field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            certifications: prev.certifications.map((cert, i) => 
                i === index ? { ...cert, [field]: value } : cert
            )
        }));
    };

    const removeCertification = (index: number) => {
        setFormData(prev => ({
            ...prev,
            certifications: prev.certifications.filter((_, i) => i !== index)
        }));
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData(prev => ({
                ...prev,
                profilePhoto: e.target.files![0]
            }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Adding team member:', formData);
        // Handle team member creation logic here
    };

    const getRoleIcon = (role: string) => {
        switch (role) {
            case 'Project Manager': return LuBriefcase;
            case 'Site Engineer': return LuHardHat;
            case 'Safety Officer': return LuUserCheck;
            case 'Supervisor': return LuUsers;
            case 'Admin Staff': return LuBuilding2;
            default: return LuUser;
        }
    };

    return (
        <div>
            <PageHeader
                title="Add Team Member"
                subtitle="Add a new member to your construction team"
                actions={
                    <Button variant="outline">
                        <LuX className="mr-2" /> Cancel
                    </Button>
                }
            />

            <div className="max-w-4xl mx-auto">
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Profile Photo */}
                        <Card className="p-6">
                            <div className="text-center">
                                <div className="w-32 h-32 bg-slate-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    {formData.profilePhoto ? (
                                        <img 
                                            src={URL.createObjectURL(formData.profilePhoto)} 
                                            alt="Profile" 
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    ) : (
                                        <LuCamera size={48} className="text-slate-400" />
                                    )}
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoUpload}
                                    className="hidden"
                                    id="photo-upload"
                                />
                                <Button 
                                    type="button" 
                                    variant="outline" 
                                    onClick={() => document.getElementById('photo-upload')?.click()}
                                    className="w-full"
                                >
                                    <LuUpload className="mr-2" /> Upload Photo
                                </Button>
                            </div>
                        </Card>

                        {/* Basic Information */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center gap-2 mb-6">
                                <LuUser className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Basic Information</h3>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        First Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Enter first name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Last Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Enter last name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Email Address *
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
                                        Phone Number *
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
                        </Card>

                        {/* Role & Department */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center gap-2 mb-6">
                                <LuBriefcase className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Role & Department</h3>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Role *
                                    </label>
                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                    >
                                        <option value="">Select Role</option>
                                        {roles.map(role => {
                                            const RoleIcon = getRoleIcon(role);
                                            return (
                                                <option key={role} value={role}>
                                                    {role}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Department *
                                    </label>
                                    <select
                                        name="department"
                                        value={formData.department}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                    >
                                        <option value="">Select Department</option>
                                        {departments.map(dept => (
                                            <option key={dept} value={dept}>{dept}</option>
                                        ))}
                                    </select>
                                </div>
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
                                        <option value="On Leave">On Leave</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Experience *
                                    </label>
                                    <input
                                        type="text"
                                        name="experience"
                                        value={formData.experience}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="e.g., 5 years"
                                    />
                                </div>
                            </div>
                        </Card>

                        {/* Employment Details */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center gap-2 mb-6">
                                <LuCalendar className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Employment Details</h3>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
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
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Work Location *
                                    </label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="e.g., Mumbai Office"
                                    />
                                </div>
                            </div>
                            
                            <div className="mt-4">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Address
                                </label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    rows={3}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                    placeholder="Enter full address"
                                />
                            </div>
                        </Card>

                        {/* Emergency Contact */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center gap-2 mb-6">
                                <LuPhone className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Emergency Contact</h3>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Contact Name
                                    </label>
                                    <input
                                        type="text"
                                        name="emergencyContact"
                                        value={formData.emergencyContact}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Emergency contact name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Contact Phone
                                    </label>
                                    <input
                                        type="tel"
                                        name="emergencyPhone"
                                        value={formData.emergencyPhone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                        placeholder="Emergency contact phone"
                                    />
                                </div>
                            </div>
                        </Card>

                        {/* Skills */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <LuHardHat className="text-blue-600" size={20} />
                                    <h3 className="text-lg font-semibold text-slate-800">Skills & Expertise</h3>
                                </div>
                                <Button type="button" variant="outline" onClick={addSkill}>
                                    <LuPlus className="mr-2" /> Add Skill
                                </Button>
                            </div>
                            
                            <div className="space-y-3">
                                {formData.skills.map((skill, index) => (
                                    <div key={index} className="flex gap-2">
                                        <input
                                            type="text"
                                            value={skill}
                                            onChange={(e) => updateSkill(index, e.target.value)}
                                            className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                                            placeholder="Enter skill or expertise"
                                        />
                                        {formData.skills.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                onClick={() => removeSkill(index)}
                                                className="text-red-600"
                                            >
                                                <LuX size={16} />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Certifications */}
                        <Card className="p-6 lg:col-span-2">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <LuUserCheck className="text-blue-600" size={20} />
                                    <h3 className="text-lg font-semibold text-slate-800">Certifications</h3>
                                </div>
                                <Button type="button" variant="outline" onClick={addCertification}>
                                    <LuPlus className="mr-2" /> Add Certification
                                </Button>
                            </div>
                            
                            <div className="space-y-3">
                                {formData.certifications.map((cert, index) => (
                                    <div key={index} className="grid grid-cols-3 gap-2">
                                        <input
                                            type="text"
                                            value={cert.name}
                                            onChange={(e) => updateCertification(index, 'name', e.target.value)}
                                            className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                            placeholder="Certification name"
                                        />
                                        <input
                                            type="date"
                                            value={cert.issuedDate}
                                            onChange={(e) => updateCertification(index, 'issuedDate', e.target.value)}
                                            className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                        />
                                        <div className="flex gap-2">
                                            <input
                                                type="date"
                                                value={cert.expiryDate}
                                                onChange={(e) => updateCertification(index, 'expiryDate', e.target.value)}
                                                className="flex-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                            />
                                            {formData.certifications.length > 1 && (
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    onClick={() => removeCertification(index)}
                                                    className="text-red-600"
                                                >
                                                    <LuX size={16} />
                                                </Button>
                                            )}
                                        </div>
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
                            <LuPlus className="mr-2" /> Add Team Member
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
