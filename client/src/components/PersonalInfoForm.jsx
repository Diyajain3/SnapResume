import { BriefcaseBusiness, Globe, Linkedin, Mail, MapPin, Phone, User } from "lucide-react";
import React, { useMemo, useEffect } from "react";

const PersonalInfoForm = ({
  data,
  onChange,
  removeBackground,
  setRemoveBackground,
}) => {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  // Generate preview safely
  const imagePreview = useMemo(() => {
    if (!data.image) return null;
    return typeof data.image === "string"
      ? data.image
      : URL.createObjectURL(data.image);
  }, [data.image]);

  // Cleanup object URL to prevent memory leaks
  useEffect(() => {
    return () => {
      if (imagePreview && typeof data.image !== "string") {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview, data.image]);

  const fields=[
    {key: "full_name", label: "Full Name", icon: User, type: "text",placeholder:"Enter your name", required:true},
    {key: "email", label: "Email Address", icon: Mail, type: "email", required:true},
    {key: "phone", label: "Phone Number", icon: Phone, type: "tel"},
    {key: "location", label: "Location", icon: MapPin, type: "text"},
    {key: "profession", label: "Profession", icon:BriefcaseBusiness, type: "text"},
    {key: "linkedin", label: "LinkedIn Profile", icon:Linkedin, type: "url", required:true},
    {key: "website", label: "Personal Website", icon: Globe, type: "url"}
  ]
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900">
        Personal Information
      </h3>
      <p className="text-gray-600 text-sm">
        Please provide your personal details below.
      </p>

      <div className="flex items-center gap-4">
        {/* Image Upload */}
        <label htmlFor="imageUpload" className="cursor-pointer">
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Profile photo preview"
              className="w-16 h-16 rounded-full object-cover mt-5 ring ring-slate-300 hover:opacity-80"
            />
          ) : (
            <div className="inline-flex items-center gap-2 mt-5 text-slate-600 hover:text-slate-700">
              <User className="size-10 p-2.5 border rounded-full" />
              Upload User Image
            </div>
          )}

          <input
            id="imageUpload"
            type="file"
            accept="image/jpeg, image/png"
            className="hidden"
            onChange={(e) =>
              handleChange("image", e.target.files?.[0] || null)
            }
          />
        </label>

        {/* Remove Background Toggle */}
        {data.image && (
          <div>
            <p className="text-sm text-gray-700 mb-1">
              Remove Background
            </p>

            <label className="relative inline-flex items-center cursor-pointer gap-3">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={data.removeBackground || false}
                onChange={(e) =>
                  handleChange("removeBackground", e.target.checked)
                }
              />

              <div className="w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-600 transition-colors duration-200"></div>

              <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-4"></span>
            </label>
          </div>
        )}
      </div>

        {fields.map((field)=>
        {
          const Icon=field.icon;
          return(
            <div key={field.key} className="space-y-1 mt-5">
                   <label htmlFor={field.key} className="flex items-center gap-2 text-sm font-medium text-gray-600">
                    <Icon className="size-4"></Icon>
                    {field.label}
                    {field.required && <span className="text-red-500">*</span>}
                   </label>
                   <input id={field.key} type={field.type} value={data[field.key] || ""} placeholder={`Enter your ${field.label.toLowerCase()}`} onChange={(e)=> handleChange(field.key, e.target.value)} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                   required={field.required} />
              </div>

          )
        })}

    </div>
  );
};

export default PersonalInfoForm;
