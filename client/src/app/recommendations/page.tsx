'use client';

import { useState, useEffect } from 'react';
import { Navigation } from '@/components/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  TrendingUp,
  Star,
  Calendar,
  MapPin,
  Users,
  Clock,
  ExternalLink,
  Heart,
  BookmarkPlus,
  Filter,
  RefreshCw
} from 'lucide-react';

interface Recommendation {
  id: string;
  title: string;
  description: string;
  category: 'placement' | 'academic' | 'cultural' | 'internship';
  type: 'event' | 'opportunity' | 'course' | 'workshop';
  relevance: number; // 0-100
  deadline?: string;
  location?: string;
  company?: string;
  tags: string[];
  matchReasons: string[];
}

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    // Simulate loading recommendations
    setTimeout(() => {
      setRecommendations([
        {
          id: '1',
          title: 'Google Software Engineering Internship',
          description: 'Summer internship opportunity at Google for CS students',
          category: 'placement',
          type: 'opportunity',
          relevance: 95,
          deadline: '2024-11-15',
          company: 'Google',
          tags: ['internship', 'software', 'tech'],
          matchReasons: ['CS Major', 'High GPA', 'Relevant Skills']
        },
        {
          id: '2',
          title: 'Machine Learning Workshop',
          description: 'Hands-on workshop on ML algorithms and applications',
          category: 'academic',
          type: 'workshop',
          relevance: 88,
          location: 'Computer Lab 1',
          tags: ['machine-learning', 'workshop', 'hands-on'],
          matchReasons: ['Interest in AI/ML', 'Previous coursework']
        },
        {
          id: '3',
          title: 'Microsoft Azure Certification Course',
          description: 'Free online course on Azure cloud computing',
          category: 'academic',
          type: 'course',
          relevance: 82,
          tags: ['cloud', 'certification', 'azure'],
          matchReasons: ['Cloud computing interest', 'Career goals']
        },
        {
          id: '4',
          title: 'Startup Pitch Competition',
          description: 'Cultural event for entrepreneurial students',
          category: 'cultural',
          type: 'event',
          relevance: 76,
          deadline: '2024-10-30',
          location: 'Auditorium',
          tags: ['entrepreneurship', 'competition', 'cultural'],
          matchReasons: ['Leadership experience', 'Innovation interest']
        }
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  const filteredRecommendations = recommendations.filter(rec => {
    if (filter === 'all') return true;
    return rec.category === filter || rec.type === filter;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'placement': return 'bg-blue-100 text-blue-800';
      case 'academic': return 'bg-green-100 text-green-800';
      case 'cultural': return 'bg-purple-100 text-purple-800';
      case 'internship': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRelevanceColor = (relevance: number) => {
    if (relevance >= 90) return 'text-green-600';
    if (relevance >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Recommendations</h1>
              <p className="text-lg text-gray-600">Personalized opportunities based on your profile</p>
            </div>
            <Button onClick={() => setLoading(true)} variant="outline">
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
              >
                All
              </Button>
              <Button
                variant={filter === 'placement' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('placement')}
              >
                Placement
              </Button>
              <Button
                variant={filter === 'academic' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('academic')}
              >
                Academic
              </Button>
              <Button
                variant={filter === 'cultural' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('cultural')}
              >
                Cultural
              </Button>
              <Button
                variant={filter === 'internship' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('internship')}
              >
                Internship
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Recommendations Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecommendations.map((rec) => (
              <Card key={rec.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge className={getCategoryColor(rec.category)}>
                        {rec.category}
                      </Badge>
                      <Badge variant="outline">
                        {rec.type}
                      </Badge>
                    </div>
                    <div className={`text-sm font-semibold ${getRelevanceColor(rec.relevance)}`}>
                      {rec.relevance}% match
                    </div>
                  </div>
                  <CardTitle className="text-lg">{rec.title}</CardTitle>
                  <CardDescription>{rec.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {rec.company && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-2" />
                        {rec.company}
                      </div>
                    )}
                    {rec.location && (
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {rec.location}
                      </div>
                    )}
                    {rec.deadline && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        Deadline: {new Date(rec.deadline).toLocaleDateString()}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1">
                      {rec.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-blue-900 mb-1">Why recommended:</p>
                      <ul className="text-xs text-blue-700 space-y-1">
                        {rec.matchReasons.map((reason, index) => (
                          <li key={index}>• {reason}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Apply Now
                      </Button>
                      <Button size="sm" variant="outline">
                        <BookmarkPlus className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredRecommendations.length === 0 && !loading && (
          <Card className="text-center py-12">
            <CardContent>
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No recommendations found</h3>
              <p className="text-gray-600">Try adjusting your filters or update your profile for better matches.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
