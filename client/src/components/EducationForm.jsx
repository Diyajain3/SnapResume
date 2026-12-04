import React from 'react';
import { Plus, Trash2, Briefcase } from 'lucide-react';

const EducationForm = ({ data, onChange }) => {

  const addEducation = () => {
    // Optional validation: prevent adding empty previous entry
    if (data.length > 0) {
      const last = data[data.length - 1];
      if (!last.institution || !last.degree) {
        alert("Please fill previous education first");
        return;
      }
    }

    const newEducation = {
      institution: "",
      degree: "",
      field: "",
      graduation_date: "",
      gpa: ""
    };

    onChange([...data, newEducation]);
  };

  const removeEducation = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateEducation = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-4">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            Education Details
          </h3>
          <p className="text-sm text-gray-500">
            Add your education details
          </p>
        </div>

        <button
          onClick={addEducation}
          className="flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-900 rounded-lg hover:bg-green-200 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Education
        </button>
      </div>

      {/* Empty State */}
      {data.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Briefcase className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No education added yet</p>
          <p className="text-sm">Click "Add Education" to get started.</p>
        </div>
      ) : (

        <div className="space-y-3">
          {data.map((education, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg space-y-3"
            >

              {/* Title + Delete */}
              <div className="flex justify-between items-start">
                <h4 className="font-medium">
                  Education #{index + 1}
                </h4>

                <button
                  onClick={() => removeEducation(index)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Inputs */}
              <div className="grid md:grid-cols-2 gap-3">

                <input
                  type="text"
                  aria-label={`Institution for education ${index + 1}`}
                  placeholder="Institute Name"
                  value={education.institution || ""}
                  onChange={(e) =>
                    updateEducation(index, "institution", e.target.value)
                  }
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-200"
                />

                <input
                  type="text"
                  aria-label={`Degree for education ${index + 1}`}
                  placeholder="Degree"
                  value={education.degree || ""}
                  onChange={(e) =>
                    updateEducation(index, "degree", e.target.value)
                  }
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-200"
                />

                <input
                  type="text"
                  aria-label={`Field of study for education ${index + 1}`}
                  placeholder="Field of Study"
                  value={education.field || ""}
                  onChange={(e) =>
                    updateEducation(index, "field", e.target.value)
                  }
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-200"
                />

                <input
                  type="month"
                  aria-label={`Graduation date for education ${index + 1}`}
                  value={education.graduation_date || ""}
                  onChange={(e) =>
                    updateEducation(index, "graduation_date", e.target.value)
                  }
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-200"
                />

                <input
                  type="text"
                  aria-label={`Grade point average for education ${index + 1}`}
                  placeholder="GPA (e.g. 8.5)"
                  value={education.gpa || ""}
                  onChange={(e) =>
                    updateEducation(index, "gpa", e.target.value)
                  }
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-200 md:col-span-2"
                />

              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EducationForm;
