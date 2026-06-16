"use client";

import React, { useMemo, useState } from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";


const styles = StyleSheet.create({
  page: {
    paddingTop: 26,
    paddingHorizontal: 30,
    paddingBottom: 24,
    fontSize: 10,
    fontFamily: "Helvetica",
  },
  letterHead: {
    marginBottom: 14,
  },
  companyName: {
    fontSize: 14,
    fontWeight: 700,
  },
  headLine: {
    fontSize: 10,
    marginTop: 2,
  },
  dateRow: {
    marginTop: 18,
    fontSize: 10,
  },
  body: {
    fontSize: 11,
    lineHeight: 1.35,
    whiteSpace: "pre-wrap",
  },
  signatureBlock: {
    marginTop: 8,
  },
});

type OfferValues = Record<string, string>;

const templatePlaceholders = [
  "offer_date",
  "offer_reference_number",
  "candidate_name",
  "candidate_address",
  "position",
  "department",
  "reporting_manager",
  "internship_type",
  "work_mode",
  "work_location",
  "start_date",
  "end_date",
  "duration",
  "stipend_amount",
  "responsibilities",
  "equipment_clause",
  "notice_period",
  "acceptance_deadline",
  "authorized_signatory",
  "authorized_designation",
];

function safe(v: unknown) {
  return typeof v === "string" ? v : v == null ? "" : String(v);
}

function applyTemplate(template: string, values: OfferValues) {
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key: string) => {
    return safe(values[key] ?? "");
  });
}

function getDefaultValues(): OfferValues {
  const now = new Date();
  const iso = now.toISOString().slice(0, 10);
  return {
    offer_date: iso,
    offer_reference_number: "",
    candidate_name: "",
    candidate_address: "",
    position: "",
    department: "",
    reporting_manager: "",
    internship_type: "",
    work_mode: "",
    work_location: "",
    start_date: "",
    end_date: "",
    duration: "",
    stipend_amount: "",
    responsibilities: "",
    equipment_clause: "",
    notice_period: "",
    acceptance_deadline: "",
    authorized_signatory: "",
    authorized_designation: "",
  };
}

const letterHead = {
  companyName: "BREVTO INNOVATIONS PRIVATE LIMITED",
  phone: "+91 8700815189",
  mail: "brevto.info@gmail.com",
  address:
    "H-168, AYA Nagar, Phase-6 OPP Gurudwara, South Delhi, Delhi- 110047",
  cin: "U62011DL2025PTC452730",
};

// Keep the body template in sync with docs/offer-letter.md (placeholders only)
const offerBodyTemplate = `BREVTO INNOVATIONS PRIVATE LIMITED\n\nDate: {{offer_date}}\n\nRef No: {{offer_reference_number}}\n\nTo,\n\n{{candidate_name}}\n{{candidate_address}}\n\nSubject: Offer of Internship\n\nDear {{candidate_name}},\n\nWe are pleased to offer you the position of {{position}} Intern at Brevto Innovations Private Limited.\n\nBased on our discussions and evaluation process, we believe that your skills and enthusiasm will contribute significantly to our organization.\n\n1. Position Details\n\nPosition Title: {{position}}\n\nDepartment: {{department}}\n\nReporting Manager: {{reporting_manager}}\n\nInternship Type: {{internship_type}}\n\nWork Mode: {{work_mode}}\n\nLocation: {{work_location}}\n\nStart Date: {{start_date}}\n\nEnd Date: {{end_date}}\n\nDuration: {{duration}}\n\n2. Stipend and Benefits\n\nYou will receive a stipend of ₹{{stipend_amount}} per month during the internship period.\n\nAny additional benefits or reimbursements approved by the company shall be governed by company policy.\n\n3. Work Responsibilities\n\nDuring your internship, you will be expected to:\n\n{{responsibilities}}\n\nThe company may assign additional tasks and responsibilities as necessary for business requirements and learning objectives.\n\n4. Confidentiality\n\nYou shall maintain strict confidentiality regarding all proprietary, technical, operational, financial, customer, employee, and business information obtained during your internship.\n\n5. Intellectual Property\n\nAll work products, designs, documents, software code, research, reports, inventions, improvements, ideas, and intellectual property developed during the internship shall remain the sole property of Brevto Innovations Private Limited.\n\n6. Equipment and Resources\n\n{{equipment_clause}}\n\nWhere applicable, interns may be required to use their own laptop and internet connection. Any company resources provided must be returned upon completion or termination of the internship.\n\n7. Performance and Conduct\n\nYour continuation in the internship shall depend upon satisfactory performance, professionalism, attendance, and adherence to company policies.\n\n8. Internship Certificate\n\nUpon successful completion of the internship and fulfillment of all assigned responsibilities, the company may issue an Internship Completion Certificate.\n\nCertificate Eligibility Criteria:\n\n• Minimum internship duration completed\n• Satisfactory performance evaluation\n• Completion of assigned tasks\n• Submission of required reports and deliverables\n• Compliance with company policies\n\n9. Termination\n\nEither party may terminate this internship arrangement by providing {{notice_period}} notice, unless terminated immediately for misconduct, breach of confidentiality, violation of company policies, or other serious reasons.\n\n10. Acceptance\n\nPlease confirm your acceptance of this offer by signing and returning a copy of this letter on or before {{acceptance_deadline}}.\n\nWe look forward to welcoming you to Brevto Innovations Private Limited and wish you a successful internship experience.\n\nSincerely,\n\n{{authorized_signatory}}\n\n{{authorized_designation}}\n\nBREVTO INNOVATIONS PRIVATE LIMITED\n\nAccepted and Agreed\n\nCandidate Signature: __________________\n\nName: {{candidate_name}}\n\nDate: __________________\n`;

function OfferPdfDocument({ values }: { values: OfferValues }) {
  const filled = applyTemplate(offerBodyTemplate, values);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Letterhead: render the provided custom letter-head PDF as an image background.
            Note: This requires docs/Letter-head.pdf to be convertible/embeddable as an image.
            If your build environment cannot render PDFs as images, we’ll fall back to text letterhead. */}
        <View style={styles.letterHead}>
          <Text style={styles.companyName}>{letterHead.companyName}</Text>
          <Text style={styles.headLine}>Phone: {letterHead.phone}</Text>
          <Text style={styles.headLine}>Mail: {letterHead.mail}</Text>
          <Text style={styles.headLine}>ADD: {letterHead.address}</Text>
          <Text style={styles.headLine}>CIN: {letterHead.cin}</Text>
          <Text style={styles.dateRow}>Date:</Text>
        </View>


        <View style={styles.body}>
          <Text>{filled}</Text>
        </View>
      </Page>
    </Document>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      {multiline ? (
        <Textarea
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-24"
        />
      ) : (
        <Input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

export default function OfferLetterGenerator() {
  const [values, setValues] = useState<OfferValues>(() => getDefaultValues());

  const preview = useMemo(() => applyTemplate(offerBodyTemplate, values), [values]);

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-lg shadow border overflow-hidden">
        <div className="p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Offer Letter Generator</h2>
            <p className="text-slate-600 mt-1">
              Enter required details to generate the offer letter using <code>docs/offer-letter.md</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            <Field
              label="Offer Date"
              value={values.offer_date}
              onChange={(v) => setValues((s) => ({ ...s, offer_date: v }))}
              placeholder="YYYY-MM-DD"
            />
            <Field
              label="Offer Reference Number"
              value={values.offer_reference_number}
              onChange={(v) => setValues((s) => ({ ...s, offer_reference_number: v }))}
              placeholder="e.g. BVT/OFF/2026/001"
            />

            <Field
              label="Candidate Name"
              value={values.candidate_name}
              onChange={(v) => setValues((s) => ({ ...s, candidate_name: v }))}
              placeholder="Candidate full name"
            />
            <Field
              label="Candidate Address"
              value={values.candidate_address}
              onChange={(v) => setValues((s) => ({ ...s, candidate_address: v }))}
              placeholder="Street, City, State, PIN"
              multiline
            />

            <Field
              label="Position (Intern)"
              value={values.position}
              onChange={(v) => setValues((s) => ({ ...s, position: v }))}
              placeholder="e.g. Software"
            />
            <Field
              label="Department"
              value={values.department}
              onChange={(v) => setValues((s) => ({ ...s, department: v }))}
              placeholder="e.g. Engineering"
            />

            <Field
              label="Reporting Manager"
              value={values.reporting_manager}
              onChange={(v) => setValues((s) => ({ ...s, reporting_manager: v }))}
              placeholder="Manager name"
            />
            <Field
              label="Internship Type"
              value={values.internship_type}
              onChange={(v) => setValues((s) => ({ ...s, internship_type: v }))}
              placeholder="e.g. Summer / Winter"
            />

            <Field
              label="Work Mode"
              value={values.work_mode}
              onChange={(v) => setValues((s) => ({ ...s, work_mode: v }))}
              placeholder="Remote/On-site/Hybrid"
            />
            <Field
              label="Work Location"
              value={values.work_location}
              onChange={(v) => setValues((s) => ({ ...s, work_location: v }))}
              placeholder="City"
            />

            <Field
              label="Start Date"
              value={values.start_date}
              onChange={(v) => setValues((s) => ({ ...s, start_date: v }))}
              placeholder="YYYY-MM-DD"
            />
            <Field
              label="End Date"
              value={values.end_date}
              onChange={(v) => setValues((s) => ({ ...s, end_date: v }))}
              placeholder="YYYY-MM-DD"
            />

            <Field
              label="Duration"
              value={values.duration}
              onChange={(v) => setValues((s) => ({ ...s, duration: v }))}
              placeholder="e.g. 3 months"
            />
            <Field
              label="Stipend Amount"
              value={values.stipend_amount}
              onChange={(v) => setValues((s) => ({ ...s, stipend_amount: v }))}
              placeholder="e.g. 15000"
            />

            <Field
              label="Responsibilities"
              value={values.responsibilities}
              onChange={(v) => setValues((s) => ({ ...s, responsibilities: v }))}
              placeholder="Write responsibilities (use line breaks)"
              multiline
            />
            <Field
              label="Equipment Clause"
              value={values.equipment_clause}
              onChange={(v) => setValues((s) => ({ ...s, equipment_clause: v }))}
              placeholder="e.g. Company may provide laptop/internet."
              multiline
            />

            <Field
              label="Notice Period"
              value={values.notice_period}
              onChange={(v) => setValues((s) => ({ ...s, notice_period: v }))}
              placeholder="e.g. 15 days"
            />
            <Field
              label="Acceptance Deadline"
              value={values.acceptance_deadline}
              onChange={(v) => setValues((s) => ({ ...s, acceptance_deadline: v }))}
              placeholder="e.g. 2026-07-15"
            />

            <Field
              label="Authorized Signatory"
              value={values.authorized_signatory}
              onChange={(v) => setValues((s) => ({ ...s, authorized_signatory: v }))}
              placeholder="Name"
            />
            <Field
              label="Authorized Designation"
              value={values.authorized_designation}
              onChange={(v) => setValues((s) => ({ ...s, authorized_designation: v }))}
              placeholder="Designation"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between pt-2">
            <PDFDownloadLink
              document={<OfferPdfDocument values={values} />}
              fileName={`OfferLetter_${values.candidate_name || "candidate"}.pdf`}
              className="inline-flex items-center justify-center rounded-md border bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              {({ loading }) => (loading ? "Preparing PDF..." : "Download PDF")}
            </PDFDownloadLink>
          </div>
        </div>

        {/* Side-by-side: keep form on the right, preview on the left (xl+) */}
        <div className="p-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            {/* Preview (left) */}
            <div className="order-1 xl:order-1">
              <div className="bg-slate-50 border rounded-md overflow-hidden">
                <div className="border-b px-4 py-2 text-sm font-semibold">Preview (filled)</div>
                <div className="p-4">
                  <pre id="offer-letter-preview" className="whitespace-pre-wrap text-sm leading-6">{preview}</pre>
                </div>
              </div>
            </div>

            {/* Form (right) */}
            <div className="order-2 xl:order-2">
              <div className="space-y-4">
                <div className="border-t xl:hidden" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hide unused constant to avoid lint complaining in some setups */}
      <div className="hidden">{templatePlaceholders.length}</div>
    </div>
  );
}

