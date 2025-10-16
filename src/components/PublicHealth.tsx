import { Shield, AlertCircle, MapPinned, BarChart3 } from "lucide-react";

const PublicHealth = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-background to-card/20">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(220_30%_20%/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(220_30%_20%/0.1)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Public Health <span className="text-primary">Intelligence</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Actionable insights for global health decision-makers
          </p>
        </div>

        {/* Main grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Emerging Variants Alert */}
          <div className="lg:col-span-2 p-6 rounded-xl bg-card/40 backdrop-blur-sm border border-border hover:border-primary/50 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-destructive/20">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Emerging Variant Alerts</h3>
                <p className="text-sm text-muted-foreground">High-priority surveillance targets</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                {
                  variant: "XBB.1.16 (Arcturus)",
                  location: "Southeast Asia",
                  risk: "High",
                  mutations: "S:K478R, S:L452R",
                  growth: "+45%",
                },
                {
                  variant: "JN.1",
                  location: "North America",
                  risk: "Medium",
                  mutations: "S:L455S",
                  growth: "+28%",
                },
              ].map((alert, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-background/50 border border-border hover:bg-card/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-semibold text-lg">{alert.variant}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPinned className="h-3 w-3" />
                        {alert.location}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs px-2 py-1 rounded-full bg-destructive/20 text-destructive">
                        {alert.risk} Risk
                      </span>
                      <span className="text-xs text-primary font-semibold">
                        {alert.growth} weekly growth
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground font-mono bg-muted/30 px-2 py-1 rounded">
                    Key mutations: {alert.mutations}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Score Card */}
          <div className="p-6 rounded-xl bg-card/40 backdrop-blur-sm border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-primary/20">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Global Risk Score</h3>
            </div>

            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-primary/30 bg-gradient-radial mb-4 relative">
                <div className="text-4xl font-bold text-primary">7.2</div>
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin-slow" />
              </div>
              <div className="text-sm text-muted-foreground">
                Moderate global threat level
              </div>
            </div>

            <div className="space-y-2">
              {[
                { label: "Transmission Rate", value: 85 },
                { label: "Immune Escape", value: 62 },
                { label: "Severity Index", value: 48 },
              ].map((metric, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{metric.label}</span>
                    <span className="text-primary font-semibold">{metric.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sampling recommendations map */}
        <div className="max-w-6xl mx-auto p-6 rounded-xl bg-card/40 backdrop-blur-sm border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-secondary/20">
              <BarChart3 className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Sampling Recommendations</h3>
              <p className="text-sm text-muted-foreground">Under-sampled regions requiring increased surveillance</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { region: "Central Africa", current: 234, recommended: 1200, priority: "High" },
              { region: "South America", current: 567, recommended: 1500, priority: "Medium" },
              { region: "Southeast Asia", current: 892, recommended: 1800, priority: "Medium" },
            ].map((region, index) => (
              <div
                key={index}
                className="p-4 rounded-lg bg-background/50 border border-border hover:border-secondary/50 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="font-semibold">{region.region}</div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    region.priority === "High" 
                      ? "bg-destructive/20 text-destructive" 
                      : "bg-secondary/20 text-secondary"
                  }`}>
                    {region.priority}
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current samples:</span>
                    <span className="font-semibold">{region.current}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Recommended:</span>
                    <span className="text-primary font-semibold">{region.recommended}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-secondary to-primary"
                      style={{ width: `${(region.current / region.recommended) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicHealth;