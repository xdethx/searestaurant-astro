// src/lib/fetchers.js

import { client } from './sanity.js';
import {
  aboutUsSectionQuery,
  heroSectionQuery,
  ourChefsSectionQuery,
  parallaxSectionQuery,
  servicesSectionQuery,
  footerSectionQuery,
  pageHeaderQuery
} from './queries.js';

// HER BİR FETCHER İÇİN TEK TEK FONKSİYONLAR:

export async function fetchAboutUsSection() {
  try {
    return await client.fetch(aboutUsSectionQuery);
  } catch (err) {
    console.error("Error fetching About Us section:", err);
    return null;
  }
}

export async function fetchHeroSection() {
  try {
    return await client.fetch(heroSectionQuery);
  } catch (err) {
    console.error("Error fetching Hero section:", err);
    return null;
  }
}

export async function fetchOurChefsSection() {
  try {
    return await client.fetch(ourChefsSectionQuery);
  } catch (err) {
    console.error("Error fetching Our Chefs section:", err);
    return null;
  }
}

export async function fetchParallaxSection() {
  try {
    return await client.fetch(parallaxSectionQuery);
  } catch (err) {
    console.error("Error fetching Parallax section:", err);
    return null;
  }
}

export async function fetchServicesSection() {
  try {
    return await client.fetch(servicesSectionQuery);
  } catch (err) {
    console.error("Error fetching Services section:", err);
    return null;
  }
}

export async function fetchFooterSection() {
  try {
    return await client.fetch(footerSectionQuery);
  } catch (err) {
    console.error("Error fetching Footer section:", err);
    return null;
  }
}

// (İsteğe bağlı) Ortak başlık bileşeni gibi başka bölümler varsa:
export async function fetchPageHeader(query) {
  try {
    return await client.fetch(query);
  } catch (err) {
    console.error("Error fetching page header:", err);
    return null;
  }
}
