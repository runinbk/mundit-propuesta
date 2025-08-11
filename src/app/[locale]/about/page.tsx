import Image from 'next/image';
import { Award, Target, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslations } from 'next-intl';

const teamMembers = [
  { name: 'John Doe', role: 'Founder & CEO', image: 'https://placehold.co/300x300.png', hint: 'man portrait' },
  { name: 'Jane Smith', role: 'Head of Toy Curation', image: 'https://placehold.co/300x300.png', hint: 'woman portrait' },
  { name: 'Peter Jones', role: 'Lead Play Officer', image: 'https://placehold.co/300x300.png', hint: 'person smiling' },
];

export default function AboutPage() {
  const t = useTranslations('AboutPage');
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative h-96 bg-primary/10">
        <Image 
            src="https://placehold.co/1600x600.png" 
            alt="A collection of colorful toys" 
            layout="fill" 
            objectFit="cover"
            data-ai-hint="colorful toys background"
            className="opacity-20"
        />
        <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-secondary">{t('title')}</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl text-secondary/80">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-6">{t('ourStoryTitle')}</h2>
            <div className="space-y-4 text-muted-foreground">
                <p>
                    {t('ourStoryText1')}
                </p>
                <p>
                    {t('ourStoryText2')}
                </p>
            </div>
          </div>
          <div>
            <Image 
                src="https://placehold.co/600x400.png" 
                alt="Vintage photo of the first Munditoys store" 
                width={600} 
                height={400} 
                className="rounded-lg shadow-xl"
                data-ai-hint="vintage toy store"
            />
          </div>
        </div>
      </section>

      {/* Mission and Values Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-secondary mb-12">{t('principlesTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="bg-primary text-primary-foreground p-4 rounded-full mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">{t('qualityTitle')}</h3>
              <p className="text-muted-foreground">{t('qualityText')}</p>
            </div>
            <div className="flex flex-col items-center">
               <div className="bg-primary text-primary-foreground p-4 rounded-full mb-4">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">{t('educationTitle')}</h3>
              <p className="text-muted-foreground">{t('educationText')}</p>
            </div>
            <div className="flex flex-col items-center">
               <div className="bg-primary text-primary-foreground p-4 rounded-full mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">{t('communityTitle')}</h3>
              <p className="text-muted-foreground">{t('communityText')}</p>
            </div>
          </div>
        </div>
      </section>

       {/* Meet the Team Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-center text-secondary mb-12">{t('teamTitle')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map(member => (
              <Card key={member.name} className="text-center">
                <CardContent className="p-6">
                  <Image 
                    src={member.image} 
                    alt={`Photo of ${member.name}`}
                    width={120} 
                    height={120} 
                    className="rounded-full mx-auto mb-4 border-4 border-primary/20"
                    data-ai-hint={member.hint}
                  />
                  <h3 className="text-lg font-bold text-primary">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
