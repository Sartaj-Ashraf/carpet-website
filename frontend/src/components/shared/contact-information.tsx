import React from "react"
import { Mail, Phone, MapPin } from "lucide-react"
import { contactOptions } from "@/utils/contants"

export const ContactInformation = () => {
  return (
    <div>
      <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">
        Contact Information
      </h2>
      <div className="space-y-8">
        <div className="flex gap-4 items-start">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Mail className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-foreground mb-1">Email</h3>
            <a href="mailto:mirsoninternational@rediffmail.com" className="text-muted-foreground hover:text-primary transition">
              {contactOptions.email}
            </a>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Phone className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-foreground mb-1">Phone</h3>
            <a href={`tel:${contactOptions.defaultPhone}`} className="block text-muted-foreground hover:text-primary transition">
              {contactOptions.defaultPhone}
            </a>
            <a href={`tel:${contactOptions.phone2}`} className="block text-muted-foreground hover:text-primary transition">
              {contactOptions.phone2}
            </a>
            <a href={`tel:${contactOptions.phone3}`} className="block text-muted-foreground hover:text-primary transition">
              {contactOptions.phone3}
            </a>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
            <MapPin className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-foreground mb-1">Address</h3>
            <p className="text-muted-foreground leading-relaxed w-full md:w-[52%]">
              {contactOptions.address}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
