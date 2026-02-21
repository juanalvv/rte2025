import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Link, useParams } from "react-router-dom"
import type { Template } from "@/types/template"
import templatesData from "@/db/db.json"
import { Label } from "@radix-ui/react-label"
import { Trash } from "lucide-react"

export default function TemplatesPage() {
  const { id } = useParams();

  const [templates, setTemplates] = useState<Template[]>([])

  useEffect(() => {
    setTemplates(templatesData)
  }, [])

  const template = templates.find(t => String(t.id) === id);

  const [fields, setFields] = useState<Template['fields']>([])

  useEffect(() => {
    setFields(template ? template.fields : [])
  }, [template])

  // const fields = template ? template.fields : [];

  console.log('Template:', template);
  console.log('Fields:', fields);

  const addField = () => {
    setFields(prev => [
      ...prev,
      { id: (prev.length || 0) + 1, label: ``, type: "text" }
    ])
  }

  const save = async () => {
    if (!template) return;

    const updatedTemplate = { ...template, fields };

    try {
      const res = await fetch(`http://localhost:4000/templates/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTemplate),
      });

      if (!res.ok) throw new Error("Failed to save template");
      alert("Template saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Error saving template.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-white px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-500 mb-4 sm:mb-8">FireForm</h1>

      <div className="w-full max-w-2xl sm:max-w-3xl space-y-4 sm:space-y-6">
        <h2 className="text-lg sm:text-2xl font-bold">Template ID: {id}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <Label htmlFor="template-name" className="font-medium text-sm sm:text-base">Template Name</Label>
            <Input id="template-name" value={template?.name} className="mt-2 text-sm" />
          </div>
          <div>
            <Label htmlFor="upload-document" className="font-medium text-sm sm:text-base">Upload Document</Label>
            <Input id="upload-document" placeholder="upload document" type="file" className="mt-2 text-sm" />
          </div>
        </div>
        <hr className="w-full my-3 sm:my-4 border-gray-200 border-0.5" />
        <p className="text-sm sm:text-base">Inputs in the template will be:</p>

        {fields.map((field) => (
          <div key={field.id} className="flex flex-col sm:flex-row gap-3 sm:gap-5">
            <Input 
              value={field.label} 
              onChange={(e) => {
                const newLabel = e.target.value;
                setFields(prev => prev.map(f => f.id === field.id ? { ...f, label: newLabel } : f));
              }} 
              className="flex-1 text-sm"
            />
            <Button
              variant="outline"
              className="ml-0 sm:ml-2 text-red-600 w-full sm:w-auto text-sm"
              onClick={() =>
                setTemplates(prev =>
                  prev.map(t =>
                    String(t.id) === id
                      ? { ...t, fields: t.fields.filter(f => f.id !== field.id) }
                      : t
                  )
                )
              }
            >
              <Trash className="size-4 sm:size-3.5" />
            </Button>
          </div>
        ))}

        <Button
          variant="outline"
          className="bg-orange-100 text-orange-700 hover:bg-orange-200 w-full sm:w-auto text-sm"
          onClick={addField}
        >
          Add more
        </Button>

        <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-5 pt-4">
          <Link to="/dashboard/form-templates" className="w-full sm:w-auto">
            <Button variant="outline" className="text-gray-700 w-full sm:w-auto text-sm">
              Go Back
            </Button>
          </Link>
          <Button className="bg-gradient-to-r from-orange-500 to-red-500 text-white w-full sm:w-auto text-sm" onClick={save}>
            Save Template
          </Button>
        </div>
      </div>
    </div>
  )
}