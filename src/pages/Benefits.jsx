import BenefitGrid from '../components/BenefitGrid';
import CtaBand from '../components/CtaBand';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';

export default function Benefits() {
  return (
    <>
      <PageHeader title="Benefits" intro="What educators can take back to their classrooms and institutions." />
      <Section><BenefitGrid /></Section>
      <CtaBand />
    </>
  );
}
