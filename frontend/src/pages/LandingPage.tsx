import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare, Users, Lightbulb, Sparkles, Shield, Zap } from 'lucide-react';

export default function LandingPage() {
  const features = [
    {
      icon: MessageSquare,
      title: 'Anonymous Chat',
      description: 'Connect with peers anonymously and build genuine connections'
    },
    {
      icon: Lightbulb,
      title: 'Startup Ideas Hub',
      description: 'Share your ideas and find co-founders for your next big venture'
    },
    {
      icon: Users,
      title: 'Talent Search',
      description: 'Find students with specific skills and tech stacks for your projects'
    },
    {
      icon: Shield,
      title: 'Project Circles',
      description: 'Create collaborative spaces for your team projects'
    },
    {
      icon: Sparkles,
      title: 'AI Suggestions',
      description: 'Get intelligent recommendations for teammates and skills'
    },
    {
      icon: Zap,
      title: 'Club Collaboration',
      description: 'Join campus clubs and participate in exciting projects'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Sign Up',
      description: 'Create your profile with your skills and interests'
    },
    {
      number: '02',
      title: 'Explore',
      description: 'Browse ideas, find talent, and join circles'
    },
    {
      number: '03',
      title: 'Collaborate',
      description: 'Work together on projects and build amazing things'
    }
  ];

  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Connect. Build. Collaborate.{' '}
            <span className="text-gradient">Anonymously.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The ultimate campus collaboration platform for college students to find co-founders, 
            build projects, and connect with like-minded peers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="gradient-primary text-white text-lg px-8">
                Get Started
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Explore Platform
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to collaborate and build amazing projects
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="glass-card-hover">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground">
            Get started in three simple steps
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto text-white text-2xl font-bold">
                {step.number}
              </div>
              <h3 className="text-2xl font-semibold">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">What Students Say</h2>
          <p className="text-xl text-muted-foreground">
            Hear from our community members
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="glass-card">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-semibold">
                    U{i}
                  </div>
                  <div>
                    <p className="font-semibold">Student {i}</p>
                    <p className="text-sm text-muted-foreground">Computer Science</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic">
                  "Testimonial content coming soon. This platform has been amazing for finding 
                  collaborators and building projects!"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <Card className="glass-card border-2 border-primary/20">
          <CardContent className="pt-12 pb-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of students already collaborating on ConnectX
            </p>
            <Link to="/signup">
              <Button size="lg" className="gradient-primary text-white text-lg px-8">
                Create Your Account
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
