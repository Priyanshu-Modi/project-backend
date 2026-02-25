import type { Schema, Struct } from '@strapi/strapi';

export interface GlobalFooter extends Struct.ComponentSchema {
  collectionName: 'components_global_footers';
  info: {
    displayName: 'Footer';
  };
  attributes: {};
}

export interface GlobalHeader extends Struct.ComponentSchema {
  collectionName: 'components_global_headers';
  info: {
    displayName: 'header';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.link', false>;
    logo: Schema.Attribute.Component<'shared.logo', false>;
    navItems: Schema.Attribute.Component<'shared.link', true>;
    number: Schema.Attribute.Component<'shared.link', false>;
  };
}

export interface SectionsCompassionate extends Struct.ComponentSchema {
  collectionName: 'components_sections_compassionates';
  info: {
    displayName: 'compassionate';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.link', false>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsContentHeader extends Struct.ComponentSchema {
  collectionName: 'components_sections_content_headers';
  info: {
    displayName: 'contentHeader';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsFeatureServices extends Struct.ComponentSchema {
  collectionName: 'components_sections_feature_services';
  info: {
    displayName: 'featureServices';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    serviceBox: Schema.Attribute.Component<'shared.service-box', true>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    displayName: 'hero';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.link', false>;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    heroImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SectionsInsuranceContent extends Struct.ComponentSchema {
  collectionName: 'components_sections_insurance_contents';
  info: {
    displayName: 'insuranceContent';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsMissionApproach extends Struct.ComponentSchema {
  collectionName: 'components_sections_mission_approaches';
  info: {
    displayName: 'missionApproach';
  };
  attributes: {
    description1: Schema.Attribute.Text;
    description2: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    title1: Schema.Attribute.String;
    title2: Schema.Attribute.String;
  };
}

export interface SectionsPartnersCommunity extends Struct.ComponentSchema {
  collectionName: 'components_sections_partners_communities';
  info: {
    displayName: 'partnersCommunity';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    partnerList: Schema.Attribute.Component<'shared.partner-list', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsServiceList extends Struct.ComponentSchema {
  collectionName: 'components_sections_service_lists';
  info: {
    displayName: 'serviceList';
  };
  attributes: {
    singleServiceBox: Schema.Attribute.Component<
      'shared.single-service-box',
      true
    >;
  };
}

export interface SectionsWelcomeSec extends Struct.ComponentSchema {
  collectionName: 'components_sections_welcome_secs';
  info: {
    displayName: 'welcomeSec';
  };
  attributes: {
    description: Schema.Attribute.Text;
    description3: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsWhyChoose extends Struct.ComponentSchema {
  collectionName: 'components_sections_why_chooses';
  info: {
    displayName: 'whyChoose';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.link', false>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    whyFeatureCard: Schema.Attribute.Component<'shared.why-feature-card', true>;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'link';
  };
  attributes: {
    href: Schema.Attribute.String;
    label: Schema.Attribute.String;
  };
}

export interface SharedLogo extends Struct.ComponentSchema {
  collectionName: 'components_shared_logos';
  info: {
    displayName: 'logo';
  };
  attributes: {
    href: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedPartnerList extends Struct.ComponentSchema {
  collectionName: 'components_shared_partner_lists';
  info: {
    displayName: 'partnerList';
  };
  attributes: {
    description: Schema.Attribute.Text;
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String;
    ogImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedServiceBox extends Struct.ComponentSchema {
  collectionName: 'components_shared_service_boxes';
  info: {
    displayName: 'serviceBox';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedSingleServiceBox extends Struct.ComponentSchema {
  collectionName: 'components_shared_single_service_boxes';
  info: {
    displayName: 'singleServiceBox';
  };
  attributes: {
    descripiton: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedWhyFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_why_feature_cards';
  info: {
    displayName: 'whyFeatureCard';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'global.footer': GlobalFooter;
      'global.header': GlobalHeader;
      'sections.compassionate': SectionsCompassionate;
      'sections.content-header': SectionsContentHeader;
      'sections.feature-services': SectionsFeatureServices;
      'sections.hero': SectionsHero;
      'sections.insurance-content': SectionsInsuranceContent;
      'sections.mission-approach': SectionsMissionApproach;
      'sections.partners-community': SectionsPartnersCommunity;
      'sections.service-list': SectionsServiceList;
      'sections.welcome-sec': SectionsWelcomeSec;
      'sections.why-choose': SectionsWhyChoose;
      'shared.link': SharedLink;
      'shared.logo': SharedLogo;
      'shared.partner-list': SharedPartnerList;
      'shared.seo': SharedSeo;
      'shared.service-box': SharedServiceBox;
      'shared.single-service-box': SharedSingleServiceBox;
      'shared.why-feature-card': SharedWhyFeatureCard;
    }
  }
}
