'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalMembers: 0,
    livingMembers: 0,
    generations: 0,
    recentActivities: [],
  });

  useEffect(() => {
    // Fetch dashboard stats
    fetchStats();
  }, []);

  const fetchStats = async () => {
    // TODO: Implement API call
    setStats({
      totalMembers: 0,
      livingMembers: 0,
      generations: 0,
      recentActivities: [],
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s an overview of your family tree.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalMembers}</div>
            <p className="text-xs text-muted-foreground">
              Family members in your tree
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Living Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.livingMembers}</div>
            <p className="text-xs text-muted-foreground">
              Currently alive
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Generations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.generations}</div>
            <p className="text-xs text-muted-foreground">
              In your family tree
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              <Link href="/family/members/new">
                <Button variant="outline" size="sm" className="w-full">
                  Add Member
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Latest changes to your family tree
          </CardDescription>
        </CardHeader>
        <CardContent>
          {stats.recentActivities.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No recent activity. Start by{' '}
              <Link href="/family/members/new" className="text-primary hover:underline">
                adding a family member
              </Link>
              .
            </p>
          ) : (
            <div className="space-y-4">
              {/* Activity list will go here */}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>View Family Tree</CardTitle>
            <CardDescription>
              Explore your family connections visually
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/tree">
              <Button className="w-full">Open Tree View</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Manage Members</CardTitle>
            <CardDescription>
              Add, edit, or remove family members
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/family/members">
              <Button className="w-full" variant="outline">
                View All Members
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
