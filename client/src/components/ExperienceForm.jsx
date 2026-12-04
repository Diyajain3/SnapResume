import { Briefcase, Trash2, Sparkles, Plus } from 'lucide-react';
import React from 'react';
import api from '../configs/api';

const ExperienceForm = ({ data, onChange }) => {

  const handleEnhance = async (index) => {
    const description = data[index].description;
    if (!description) {
      alert("Please write something in the description first before enhancing.");
      return;
    }
    try {
      const { data: res } = await api.post("/api/ai/enhance-job-desc", {
        userContent: description,
      });
      if (res.success && res.enhancedContent) {
        updateExperience(index, "description", res.enhancedContent);
      } else {
        alert("Enhancement failed, please try again.");
      }
    } catch (error) {
      console.error("Error enhancing job description:", error);
      alert(error.response?.data?.message || "Failed to enhance job description using AI");
    }
  };

  const addExperience = () => {
    const newExperience = {
      company: "",
      position: "",
      start_date: "",
      end_date: "",
      description: "",
      is_current: false,
    };
    onChange([...data, newExperience]);
  };

  const removeExperience = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateExperience = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className='space-y-4'>
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            Professional Experience
          </h3>
          <p className="text-sm text-gray-500">
            Add your job experience
          </p>
        </div>

        <button
          onClick={addExperience}
          className="flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-900 rounded-lg hover:bg-green-200 transition-colors"
        >
          <Plus className="size-4" />
          Add Experience
        </button>
      </div>

      {/* Empty State */}
      {data.length === 0 ? (
        <div className='text-center py-8 text-gray-500'>
          <Briefcase className='w-12 h-12 mx-auto mb-3 text-gray-300' />
          <p>No work experience added yet</p>
          <p className='text-sm'>Click "Add Experience" to get started.</p>
        </div>
      ) : (
        
        <div className='space-y-2'>
          {data.map((experience, index) => (
            <div
              key={index}
              className='p-4 border border-gray-200 rounded-lg space-y-3'
            >

              {/* शीर्ष + Delete */}
              <div className='flex justify-between items-start'>
                <h4 className="font-medium">Experience #{index + 1}</h4>
                <button
                  type="button"
                  aria-label={`Remove experience ${index + 1}`}
                  onClick={() => removeExperience(index)}
                  className='text-red-500 hover:text-red-700 transition-colors'
                >
                  <Trash2 className="size-4" />
                </button>
              </div>

              {/* Inputs */}
              <div className='grid md:grid-cols-2 gap-3'>
                <input
                  type="text"
                  aria-label={`Company name for experience ${index + 1}`}
                  placeholder='Company Name'
                  value={experience.company || ""}
                  onChange={(e) =>
                    updateExperience(index, "company", e.target.value)
                  }
                  className='px-3 py-2 text-sm rounded-lg border border-gray-300'
                />

                <input
                  type="text"
                  aria-label={`Job title for experience ${index + 1}`}
                  placeholder='Job Title'
                  value={experience.position || ""}
                  onChange={(e) =>
                    updateExperience(index, "position", e.target.value)
                  }
                  className='px-3 py-2 text-sm rounded-lg border border-gray-300'
                />

                <input
                  type="month"
                  aria-label={`Start date for experience ${index + 1}`}
                  value={experience.start_date || ""}
                  onChange={(e) =>
                    updateExperience(index, "start_date", e.target.value)
                  }
                  className='px-3 py-2 text-sm rounded-lg border border-gray-300'
                />

                <input
                  type="month"
                  aria-label={`End date for experience ${index + 1}`}
                  value={experience.end_date || ""}
                  onChange={(e) =>
                    updateExperience(index, "end_date", e.target.value)
                  }
                  disabled={experience.is_current}
                  className='px-3 py-2 text-sm rounded-lg border border-gray-300 disabled:bg-gray-100'
                />
              </div>

              {/* Checkbox */}
              <label className='flex items-center gap-2'>
                <input
                  type="checkbox"
                  checked={experience.is_current || false}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    updateExperience(index, "is_current", checked);

                    if (checked) {
                      updateExperience(index, "end_date", "");
                    }
                  }}
                  className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'
                />
                <span className='text-sm text-gray-700'>
                  Currently working here
                </span>
              </label>

              {/* Description */}
              <div className='space-y-2'>
                <div className='flex items-center justify-between'>
                  <label htmlFor={`experience-description-${index}`} className='text-sm font-medium text-gray-700'>
                    Job Description
                  </label>

                  <button
                    onClick={() => handleEnhance(index)}
                    type="button"
                    className='flex items-center gap-1 px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'
                  >
                    <Sparkles className='w-3 h-3' />
                    Enhance with AI
                  </button>
                </div>

                <textarea
                  id={`experience-description-${index}`}
                  rows={4}
                  value={experience.description || ""}
                  onChange={(e) =>
                    updateExperience(index, "description", e.target.value)
                  }
                  placeholder='Describe your key responsibilities and achievements...'
                  className='w-full text-sm px-3 py-2 rounded-lg border border-gray-300 resize-none'
                />
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExperienceForm;
