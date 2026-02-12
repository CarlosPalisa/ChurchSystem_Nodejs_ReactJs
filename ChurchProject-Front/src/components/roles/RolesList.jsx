import { useState, useEffect } from "react";
import { useModules } from "../../context/ModulesContext";
import { Delete, Edit } from "lucide-react";

export default function RolesList({ onEdit, onDelete }) {

    const { fetchRoles, roles } = useModules();
    
    useEffect(() => {
        fetchRoles();
    }, []);

  return (
    <div className="flex-1 overflow-y-auto">
      <ul className="space-y-4">
        {roles.map((role) => (
          <li
            key={role._id}
            className="border rounded-lg p-4 shadow-sm flex justify-between items-center"
          >
            {/* TEXTOS */}
            <div>
              <h3 className="text-lg font-semibold">{role.name}</h3>
              <p className="text-gray-600">{role.description}</p>
            </div>

            {/* BOTONES JUNTOS */}
            <div className="flex gap-2">
              <button 
                  className="bg-green-500 text-white p-2 rounded-lg flex items-center justify-center"
                   onClick={() => onEdit(role)}
                >
                <Edit className="w-5 h-5" />
              </button>

                <button 
                  className="bg-red-500 text-white p-2 rounded-lg flex items-center justify-center"
                  onClick={() => onDelete(role._id)}
                >
                <Delete className="w-5 h-5" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
