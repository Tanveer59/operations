import { PageHeader } from "@/components/dashboard-layout";
import { EtsyConnectionCard } from "@/features/etsy/etsy-connection-card";
import { getSettings } from "@/features/settings/service";
import { etsyService } from "@/services/etsy.service";
import { SettingsForm } from "@/features/settings/settings-form";
export default async function SettingsPage(){const [settings,health,lastSync]=await Promise.all([getSettings(),etsyService.health(),etsyService.lastSync()]);return <><PageHeader title="Settings" description="Manage company, business, system, and integration preferences."/><div className="space-y-6"><SettingsForm settings={settings}/><EtsyConnectionCard status={health.status} message={health.message} lastSync={lastSync?.syncTime?String(lastSync.syncTime):""}/></div></>}
