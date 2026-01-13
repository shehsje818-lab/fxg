import { PageLayout } from "@/components/Layout/PageLayout";

const Contact = () => {
  return (
    <PageLayout>
      {/* Header */}
      <section className="border-b border-border">
        <div className="container py-12 md:py-16">
          <div className="max-w-2xl">
            <h1 className="text-2xl md:text-3xl font-semibold text-foreground mb-2">
              Contact
            </h1>
            <p className="text-muted-foreground">
              Get in touch with the Fakepixel Giveaways team.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto space-y-8">
            <div>
              <h2 className="text-base font-medium text-foreground mb-1">Discord</h2>
              <p className="text-sm text-muted-foreground">
                For questions regarding applications, please contact us through our official Discord server. 
                This is the only way to reach the Fakepixel Giveaways team.
              </p>
            </div>

            <div>
              <h2 className="text-base font-medium text-foreground mb-1">Notice</h2>
              <p className="text-sm text-muted-foreground">
                Please do not contact staff members directly about your application status. 
                All applicants will be notified through official channels once a decision has been made.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
