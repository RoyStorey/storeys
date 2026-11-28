import install from '../assets/gallery/13.jpg';
import maintenance from '../assets/showroom/showroom-3.jpg';
import sweep from '../assets/photos/chimney-sweep.jpg';
import rebuild from '../assets/gallery/14.jpg';

export const services = [
  {
    slug: 'installations',
    icon: 'home',
    title: 'Installations',
    short: 'Wood, gas, electric & pellet units — fireplaces, inserts and stoves, big jobs or small.',
    body: 'Our installation technicians are licensed and insured to take on your fireplace projects. We can handle jobs big or small. We will treat you and your home as if it were our own, and help guide you in deciding what is best to fit your needs.',
    points: ['Fireplaces, inserts & free-standing stoves', 'Stone, surround & mantel work', 'Venting & chimney liners', 'Floors protected, site cleaned daily'],
    image: install,
    alt: 'Floor-to-ceiling brick fireplace installed by Storey',
  },
  {
    slug: 'service',
    icon: 'tools',
    title: 'Service & Maintenance',
    short: 'Diagnostics and repairs for wood, coal, gas and pellet-burning units.',
    body: 'Regular maintenance ensures the safety, reliability, and efficiency of your unit. Our licensed technicians handle diagnostics and repairs for all of your wood, coal, gas, and pellet-burning units. To be sure your unit is ready for the cold winter months, we recommend scheduling your appointment in the late summer or early fall.',
    points: ['Annual gas & pellet service', 'Ignition, pilot & blower repair', 'Glass, gaskets & screens', 'Book late summer / early fall'],
    image: maintenance,
    alt: 'Gas log set burning in the Storey showroom',
  },
  {
    slug: 'sweeps',
    icon: 'broom',
    title: 'Chimney Sweeps & Inspections',
    short: 'NFPA-recommended annual sweeps and inspections by certified technicians.',
    body: 'The National Fire Protection Association (NFPA) recommends annual sweeps and inspections of your chimney. Sweeps and inspections play a crucial role in the fire safety of your home. Our certified technicians are highly trained and will only treat your home with the utmost respect and care — leaving behind a clean, safe, ready-to-use chimney.',
    points: ['Certified, highly trained techs', 'Creosote & blockage removal', 'Full safety inspection', 'Jackson’s first chimney sweep family'],
    image: sweep,
    alt: 'Chimney sweep standing on a rooftop with brushes',
  },
  {
    slug: 'repairs',
    icon: 'chimney',
    title: 'Chimney Repairs & Rebuilds',
    short: 'Tuck-pointing, crowns, flashing and caps — stop leaks before they spread.',
    body: 'Leaky chimneys can cause damage to your unit as well as the interior of your home. Our techs are equipped to prevent leaks and save you from further damage. We specialize in tuck-pointing and mortar repair, crown seals, custom flashing, caps and more — up to full chimney rebuilds.',
    points: ['Tuck-pointing & mortar repair', 'Crown seals & caps', 'Custom flashing', 'Complete chimney rebuilds'],
    image: rebuild,
    alt: 'Newly rebuilt brick chimney with stone crown and cap',
  },
] as const;
