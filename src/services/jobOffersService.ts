/*
 * Data access for the offers. Components ask here and never read the mock
 * data directly, so a real backend can replace it in one place.
 */
import {
  getStaticCategories,
  getStaticCities,
  getStaticCompanies,
  getStaticJobOffers,
  getStaticSeniorities,
  getStaticTechnologies,
  getStaticWorkModes,
  type FilterOption,
  type MockQueryResult,
} from "@/data/mockData";

export type { FilterOption };

export const allowedGetJobOffersParams = [
  "page",
  "items",
  "sort",
  "order",
  "is_active",
  "is_interview_online",
  "is_ua_supported",
  "by_title",
  "by_category",
  "by_technology",
  "by_remote",
  "by_travelling",
  "by_city",
  "by_company",
  "by_seniority",
  "by_currency",
  "by_employment",
  "by_language",
  "by_skill",
  "by_salary",
  "by_id",
  "saved",
];

export const getJobOffers = (queryParams: URLSearchParams): MockQueryResult =>
  getStaticJobOffers(queryParams);

export const getTechnologies = (): FilterOption[] => getStaticTechnologies();

export const getCategories = (): FilterOption[] => getStaticCategories();

export const getSeniorities = (): FilterOption[] => getStaticSeniorities();

export const getWorkModes = (): FilterOption[] => getStaticWorkModes();

export const getCities = (): FilterOption[] => getStaticCities();

export const getCompanies = (): FilterOption[] => getStaticCompanies();
