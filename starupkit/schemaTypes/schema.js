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
import startupIdea from '../schema/startupIdea'
import chooseUs from '../schema/chooseUs'
import industry from '../schema/industry'
import OurWork from '../schema/OurWork'
export default createSchema({
  name: 'default',
  types: schemaTypes.concat([
    headerContent,
    Navbar,
    intro,
    kits,
    ratingSection,
    trustedBy,
    featuredContent,
    startupKit,
    startupIdea,
    chooseUs,
    industry,
    OurWork,
  ]),
})
