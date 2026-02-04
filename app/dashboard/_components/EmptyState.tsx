// app/dashboard/_components/EmptyState.tsx
import { Button } from '@/components/ui/button'
import { RefreshCw, Video } from 'lucide-react'
import Link from 'next/link'

interface EmptyStateProps {
  isEmpty: boolean
  onRefresh: () => Promise<void>
}

const EmptyState = ({ isEmpty, onRefresh }: EmptyStateProps) => {
  if (isEmpty) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 flex items-center justify-center">
          <Video className="h-12 w-12 text-purple-600" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No videos yet</h3>
        <p className="text-gray-500 mb-6">Get started by creating your first video.</p>
        <Link href="/dashboard/create-new">
          <Button>
            Create Your First Video
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="text-center py-12">
      <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center">
        <RefreshCw className="h-12 w-12 text-gray-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">No videos found</h3>
      <p className="text-gray-500 mb-6">
        Try adjusting your search or filter to find what you're looking for.
      </p>
      <Button 
        variant="outline"
        onClick={onRefresh}
        className="gap-2"
      >
        <RefreshCw className="h-4 w-4" />
        Refresh Videos
      </Button>
    </div>
  )
}

export default EmptyState