import sharp from 'sharp'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { buildConfig } from 'payload'
import { Comments } from '@/collections/Comments'
import { Media } from '@/collections/Media'
import { Posts } from '@/collections/Posts'
import { Users } from '@/collections/Users'
import { s3Storage } from '@payloadcms/storage-s3'

function getS3PublicBaseUrl(): string {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3?.replace(/\/$/, '')
  const bucket = process.env.AWS_S3_BUCKET
  if (!endpoint || !bucket) return ''

  return `${endpoint}/${bucket}`
}

function buildS3FileUrl({
  filename,
  prefix,
}: {
  filename?: string | null
  prefix?: string | null
}): string {
  if (!filename || typeof filename !== 'string') return ''

  const base = getS3PublicBaseUrl()
  if (!base) return ''

  const encodedFilename = encodeURIComponent(filename)
  const key = prefix ? `${prefix.replace(/\/$/, '')}/${encodedFilename}` : encodedFilename
  return `${base}/${key}`
}

export default buildConfig({
  editor: lexicalEditor(),
  collections: [Users, Media, Posts, Comments],
  admin: {
    user: Users.slug,
  },

  // Your Payload secret - should be a complex and secure string, unguessable
  secret: process.env.PAYLOAD_SECRET || '',
  // Whichever Database Adapter you're using should go here
  // Mongoose is shown as an example, but you can also use Postgres
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  plugins: [
    s3Storage({
      collections: {
        media: {
          // Serve files directly from Neon Object Storage instead of proxying through Payload (/api/...).
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix }) =>
            buildS3FileUrl({ filename, prefix }),
        },
      },
      bucket: process.env.AWS_S3_BUCKET || '',
      config: {
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
        },
        region: process.env.AWS_REGION || '',
        endpoint: process.env.AWS_ENDPOINT_URL_S3 || undefined,
        // Neon Object Storage requires path-style addressing.
        forcePathStyle: true,
        requestChecksumCalculation: 'WHEN_REQUIRED',
      },
    }),
  ],
  // If you want to resize images, crop, set focal point, etc.
  // make sure to install it and pass it to the config.
  // This is optional - if you don't need to do these things,
  // you don't need it!

  sharp,
})