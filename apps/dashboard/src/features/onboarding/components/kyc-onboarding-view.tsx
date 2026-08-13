"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import type { OwnerKyc } from "@blumen/mock-platform";
import { ShieldCheck, Upload } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockPlatformClient } from "@/lib/mock-platform-client";

function statusBadge(status: OwnerKyc["status"]) {
  switch (status) {
    case "verified":
      return <Badge variant="success">Verified</Badge>;
    case "submitted":
      return <Badge variant="warning">Submitted</Badge>;
    case "rejected":
      return <Badge variant="danger">Rejected</Badge>;
    default:
      return <Badge variant="secondary">Not started</Badge>;
  }
}

export function KycOnboardingView() {
  const [kyc, setKyc] = useState<OwnerKyc | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [documentLabel, setDocumentLabel] = useState(
    "business_registration.pdf",
  );

  const load = async () => {
    setLoading(true);
    try {
      const data = await mockPlatformClient.getKyc();
      setKyc(data);
      setBusinessName(data.businessName || "");
      setRegistrationNumber(data.registrationNumber || "");
      setContactEmail(data.contactEmail || "");
      setContactPhone(data.contactPhone || "");
      if (data.documentLabel) setDocumentLabel(data.documentLabel);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to load KYC");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    try {
      const data = await mockPlatformClient.submitKyc({
        businessName,
        registrationNumber,
        contactEmail,
        contactPhone,
        documentLabel,
      });
      setKyc(data);
      toast.success("KYC submitted for review");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Submit failed");
    } finally {
      setSaving(false);
    }
  };

  const onVerify = async () => {
    setSaving(true);
    try {
      const data = await mockPlatformClient.verifyKyc();
      setKyc(data);
      toast.success("KYC verified — you can publish listings");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Verify failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Owner KYC"
        description="Verify your business to publish listings on the Blumen marketplace."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Owner KYC" },
        ]}
        actions={
          <Button variant="outline" asChild>
            <Link href="/apartments">Go to apartments</Link>
          </Button>
        }
      />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Verification status</CardTitle>
          </div>
          {kyc ? statusBadge(kyc.status) : null}
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          {loading ? (
            <p>Loading…</p>
          ) : kyc?.status === "verified" ? (
            <p>
              Verified{kyc.verifiedAt ? ` on ${kyc.verifiedAt.slice(0, 10)}` : ""}
              . Publish properties from Apartments to go live on the guest site.
            </p>
          ) : kyc?.status === "submitted" ? (
            <p>
              Documents submitted. For this demo, click Verify mock to approve
              instantly.
            </p>
          ) : (
            <p>
              Complete the form below. Publishing to the marketplace requires a
              verified KYC status.
            </p>
          )}
        </CardContent>
      </Card>

      <form
        onSubmit={onSubmit}
        className="grid max-w-2xl gap-4 rounded-xl border border-border bg-card p-5"
      >
        <div className="space-y-1.5">
          <Label htmlFor="businessName">Business name</Label>
          <Input
            id="businessName"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            required
            disabled={kyc?.status === "verified"}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reg">Registration number</Label>
          <Input
            id="reg"
            value={registrationNumber}
            onChange={(e) => setRegistrationNumber(e.target.value)}
            required
            disabled={kyc?.status === "verified"}
            placeholder="RC-123456"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="email">Contact email</Label>
            <Input
              id="email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              required
              disabled={kyc?.status === "verified"}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">Contact phone</Label>
            <Input
              id="phone"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              required
              disabled={kyc?.status === "verified"}
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="doc">Document (mock upload)</Label>
          <div className="flex gap-2">
            <Input
              id="doc"
              value={documentLabel}
              onChange={(e) => setDocumentLabel(e.target.value)}
              disabled={kyc?.status === "verified"}
            />
            <Button type="button" variant="outline" disabled>
              <Upload className="h-4 w-4" />
              Upload
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Upload is mocked — any label is fine for the demo.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {kyc?.status !== "verified" ? (
            <Button type="submit" disabled={saving || loading}>
              {saving ? "Saving…" : "Submit KYC"}
            </Button>
          ) : null}
          {kyc?.status === "submitted" ? (
            <Button
              type="button"
              variant="secondary"
              disabled={saving}
              onClick={() => void onVerify()}
            >
              Verify mock
            </Button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
