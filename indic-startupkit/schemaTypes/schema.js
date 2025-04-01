import createSchema from 'part:@sanity/base/schema-creator'
import schemaTypes from 'all:part:@sanity/base/schema-type'
import headerContent from '../schema/headerContent'
import Navbar from '../schema/Navbar'
import intro from '../schema/intro'
import kits from '../schema/kits'
import ratingSection from '../schema/ratingSection'
import trustedBy from '../schema/trustedBy'
import featuredContent from '../schema/featuredContent'
import startupKit from '../schema/startupKit'
import chooseUs from '../schema/chooseUs'
import industry from '../schema/industry'
import OurWork from '../schema/OurWork'
import toolkit from '../schema/toolkit'
import firstTestimonial from '../schema/Testimonials/firstTestimonial'
import secondTestimonial from '../schema/Testimonials/secondTestimonial'
import thirdTestimonial from '../schema/Testimonials/thirdTestimonial'
import fourthTestimonial from '../schema/Testimonials/fourthTestimonial'
import centerCard from '../schema/Testimonials/centerCard'
import PricingHeader from '../schema/pricing/PricingHeader'
import PricingPlan from '../schema/pricing/PricingPlan'
import section from '../schema/pricing/section'
import KitFeature from '../schema/pricing/KitFeature'
import customPlanCard from '../schema/customPlanCard'
import ProcessText from '../schema/ProcessText'
import ProcessStep from '../schema/ProcessStep'
import AboutUsHeader from '../schema/aboutUsSection/AboutUsHeader'
import ProfileOne from '../schema/aboutUsSection/ProfileOne'
import ProfileTwo from '../schema/aboutUsSection/ProfileTwo'
import portfolio from '../schema/aboutUsSection/portfolio'
import Faq from '../schema/Faq'
import footer from '../schema/footer'
import startupIdeaUI from '../schema/startupUIdea/startupIdeaUI'
import BudgetConstraint from '../schema/startupUIdea/BudgetConstraint'
import reliableTech from '../schema/startupUIdea/reliableTech'
import mvpProblem from '../schema/startupUIdea/mvpProblem'
import timeConstraint from '../schema/startupUIdea/timeConstraint'
import pricingPlanCard from '../schema/pricing/pricingPlanCard'
import contactHeader from '../schema/contactUsPage/contactHeader'
import contactInfo from '../schema/contactUsPage/contactInfo'
import newsletter from '../schema/contactUsPage/newsletter'
import privacyPolicy from '../schema/privacyPolicy'
import TermPage from '../schema/TermPage'
import cookies from '../schema/cookies'
import disclaimer from '../schema/disclaimer'
import pricingTable from '../schema/pricingTable'
import caseStudy from '../schema/blogPage/caseStudy'
import blog from '../schema/blogPage/blog'
import blogCategory from '../schema/blogPage/blogCategory'

export default createSchema({
  name: 'default',
  types: schemaTypes.concat([
    headerContent,
    Navbar,
    intro,
    kits,
    oneStopKit,
    ratingSection,
    trustedBy,
    featuredContent,
    startupKit,
    startupIdeaUI,
    BudgetConstraint,
    reliableTech,
    mvpProblem,
    timeConstraint,
    chooseUs,
    industry,
    OurWork,
    toolkit,
    // testimonial,
    firstTestimonial,
    secondTestimonial,
    thirdTestimonial,
    fourthTestimonial,
    centerCard,
    pricingTable,
    PricingHeader,
    PricingPlan,
    pricingPlanCard,
    KitFeature,
    customPlanCard,
    ProcessText,
    ProcessStep,
    AboutUsHeader,
    ProfileOne,
    ProfileTwo,
    portfolio,
    Faq,
    footer,
    blog,
    blogCategory,
    section,
    caseStudy,
    contactHeader,
    contactInfo,
    newsletter,
    privacyPolicy,
    TermPage,
    cookies,
    disclaimer,
  ]),
})
