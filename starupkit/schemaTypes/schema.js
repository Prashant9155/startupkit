import createSchema from 'part:@sanity/base/schema-creator'
import schemaTypes from 'all:part:@sanity/base/schema-type'
import headerContent from '../schema/headerContent'
import Navbar from '../schema/Navbar'
import intro from '../schema/intro'
import kits from '../schema/kits'
import ratingSection from '../schema/ratingSection'
export default createSchema({
  name: 'default',
  types: schemaTypes.concat([headerContent, Navbar, intro, kits, ratingSection]),
})
