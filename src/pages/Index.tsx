import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { PageLayout } from "@/components/Layout/PageLayout";
import { Button } from "@/components/ui/button";
import { PositionCard } from "@/components/ui/PositionCard";
import { MessageCircle } from "lucide-react";


const Index = () => {
  const { user } = useAuth();

  const handleDiscordLogin = () => {
    window.location.href = "https://discord.com/oauth2/authorize?client_id=1436396594214867115&response_type=code&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fapi%2Fauth%2Fdiscord%2Fcallback&scope=identify%20email";
  };

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="bg-card border-b border-border">
        <div className="container py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="text-sm text-muted-foreground mb-3">Applications are open</p>
            
            <h1 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">
              Join the Fakepixel Giveaways Team
            </h1>
            
            <p className="text-muted-foreground mb-6">
              We're looking for staff members and carriers to help our Discord community.
            </p>
            
            <p className="text-sm text-muted-foreground mb-6">
              Take your time with your application. We review each one carefully.
            </p>
            
            <div className="flex gap-3 flex-wrap">
              {!user ? (
                <>
                  <Button onClick={handleDiscordLogin} className="bg-indigo-600 hover:bg-indigo-700">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Join with Discord
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/about">Learn More</Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild>
                    <Link to="/apply">Begin Application</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/about">Learn More</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Positions Section */}
      <section className="py-14 md:py-16">
        <div className="container">
          <div className="mb-10">
            <h2 className="text-xl font-medium text-foreground mb-2">
              Available Positions
            </h2>
            <p className="text-sm text-muted-foreground">
              Choose a position that fits your experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl">
            <PositionCard
              title="Staff Positions"
              description="Help moderate and assist members."
              positions={["Junior Helper"]}
            />
            <PositionCard
              title="Carrier Positions"
              description="Help players through content."
              positions={["Dungeon Carrier", "Slayer Carrier"]}
            />
          </div>
        </div>
      </section>

      {/* Reassurance Section */}
      <section className="py-12 border-t border-border bg-card">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-sm text-muted-foreground mb-4">
              All applications are reviewed by our team. You'll hear back from us through Discord once we've reviewed your submission.
            </p>
            {user ? (
              <Button asChild>
                <Link to="/apply">Begin Application</Link>
              </Button>
            ) : (
              <Button onClick={handleDiscordLogin} className="bg-indigo-600 hover:bg-indigo-700">
                <MessageCircle className="w-4 h-4 mr-2" />
                Join with Discord
              </Button>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
