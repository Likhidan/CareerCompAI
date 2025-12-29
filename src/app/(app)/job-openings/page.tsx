'use client';
import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { jobs, jobRoles, jobLocations } from '@/lib/data/jobs';
import type { Job, JobLocation, JobRole } from '@/lib/types';
import { Briefcase, MapPin } from 'lucide-react';

export default function JobOpeningsPage() {
  const [selectedRole, setSelectedRole] = useState<JobRole | 'all'>('all');
  const [selectedLocation, setSelectedLocation] = useState<JobLocation | 'all'>('all');

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const roleMatch = selectedRole === 'all' || job.role === selectedRole;
      const locationMatch = selectedLocation === 'all' || job.location === selectedLocation;
      return roleMatch && locationMatch;
    });
  }, [selectedRole, selectedLocation]);

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Job Openings</h1>
        <p className="text-muted-foreground">
          Find your next opportunity. Filter by role and location.
        </p>
      </div>

      <Card className="mb-8">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="role-select" className="text-sm font-medium mb-1 block">Job Role</label>
              <Select onValueChange={(value: JobRole | 'all') => setSelectedRole(value)} defaultValue="all">
                <SelectTrigger id="role-select">
                  <SelectValue placeholder="All Roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  {jobRoles.map(role => (
                    <SelectItem key={role} value={role}>{role}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <label htmlFor="location-select" className="text-sm font-medium mb-1 block">Location</label>
              <Select onValueChange={(value: JobLocation | 'all') => setSelectedLocation(value)} defaultValue="all">
                <SelectTrigger id="location-select">
                  <SelectValue placeholder="All Locations" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {jobLocations.map(location => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {filteredJobs.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job: Job) => (
            <Card key={job.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarFallback>{job.logo}</AvatarFallback>
                  </Avatar>
                  <div className="flex-grow">
                    <CardTitle>{job.title}</CardTitle>
                    <CardDescription>{job.company}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground mb-4">{job.description}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                  <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1.5"/> {job.role}</span>
                  <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5"/> {job.location}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <a href={job.applyLink} target="_blank" rel="noopener noreferrer">Apply Now</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
            <CardContent className="py-16 text-center">
                <h3 className="text-xl font-semibold">No Matching Jobs Found</h3>
                <p className="text-muted-foreground mt-2">Try adjusting your filters to find more opportunities.</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
