import Badge from "src/components/ui/badge";
import config from "src/lib/config";
import { Card, CardHeader, CardTitle, CardContent } from "src/components/ui/card";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <Card>
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="mb-2">Environment</div>
              <Badge>{config.env}</Badge>
            </div>
            <div>
              <div className="mb-2">Commit</div>
              <div className="font-mono">{config.commit}</div>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="mt-6">
        <Link href="/">Back</Link>
      </div>
    </main>
  );
}
