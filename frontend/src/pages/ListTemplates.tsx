import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { Template } from "@/types/template"

import templatesData from "@/db/db.json"


export default function ListTemplates() {
  const [templates, setTemplates] = useState<Template[]>([])

  useEffect(() => {
    setTemplates(templatesData)
  }, [])

  return (
    <div className="flex flex-col items-center min-h-screen bg-white py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-8 sm:mb-12">Templates</h1>

      {/* Grid de templates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 w-full max-w-4xl sm:max-w-5xl lg:max-w-6xl">
        {templates.map((template) => (
          <Card key={template.id} className="shadow-md hover:shadow-lg transition-all">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-base sm:text-lg font-semibold uppercase text-slate-800 line-clamp-2">
                {template.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
              <p className="text-gray-500 text-xs sm:text-sm mb-2 line-clamp-2">{template.description}</p>
              <p className="text-gray-400 text-xs line-clamp-3">
                {template.fields.map((f) => f.label).join(", ")}
              </p>
            </CardContent>
            <CardFooter className="p-4 sm:p-6 pt-0 sm:pt-0">
              <Link to={`/dashboard/form-templates/create/${template.id}`} className="w-full">
                <Button
                  variant="default"
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white w-full text-xs sm:text-sm"
                >
                  Check template
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Botón para crear nueva plantilla */}
      <div className="mt-8 sm:mt-12 lg:mt-16">
        <Link to="/dashboard/form-templates/create/">
          <Button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 sm:px-8 py-3 sm:py-6 text-sm sm:text-lg">
            Create New Template
          </Button>
        </Link>
      </div>
    </div>
  )
}
