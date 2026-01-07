import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { useToast } from '../../components/ui/use-toast';
import { Plus, Package, Inbox, Calendar, CheckCircle, XCircle } from 'lucide-react';

export default function BloodBankDashboard() {
  const [inventory, setInventory] = useState([]);
  const [requests, setRequests] = useState([]);
  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addBloodOpen, setAddBloodOpen] = useState(false);
  const [newCampOpen, setNewCampOpen] = useState(false);
  const { toast } = useToast();

  const [bloodForm, setBloodForm] = useState({
    bloodGroup: '',
    quantity: '',
    expiryDate: '',
    source: 'donation',
    notes: '',
  });

  const [campForm, setCampForm] = useState({
    name: '',
    description: '',
    date: '',
    startTime: '',
    endTime: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    targetDonors: '',
  });

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [invRes, reqRes, campRes] = await Promise.all([
        api.get('/inventory'),
        api.get('/requests'),
        api.get('/camps'),
      ]);
      setInventory(invRes.data.data.inventory);
      setRequests(reqRes.data.data.requests);
      setCamps(campRes.data.data.camps);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBlood = async (e) => {
    e.preventDefault();
    try {
      await api.post('/inventory', bloodForm);
      toast({ title: 'Success', description: 'Blood added to inventory' });
      setAddBloodOpen(false);
      setBloodForm({ bloodGroup: '', quantity: '', expiryDate: '', source: 'donation', notes: '' });
      fetchData();
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to add blood',
        variant: 'destructive',
      });
    }
  };

  const handleApproveRequest = async (id) => {
    try {
      await api.patch(`/requests/${id}/approve`);
      toast({ title: 'Success', description: 'Request approved and blood issued' });
      fetchData();
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to approve request',
        variant: 'destructive',
      });
    }
  };

  const handleRejectRequest = async (id) => {
    try {
      await api.patch(`/requests/${id}/reject`);
      toast({ title: 'Success', description: 'Request rejected' });
      fetchData();
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to reject request',
        variant: 'destructive',
      });
    }
  };

  const handleCreateCamp = async (e) => {
    e.preventDefault();
    try {
      await api.post('/camps', {
        ...campForm,
        location: {
          address: campForm.address,
          city: campForm.city,
          state: campForm.state,
          zipCode: campForm.zipCode,
        },
      });
      toast({ title: 'Success', description: 'Camp created successfully' });
      setNewCampOpen(false);
      setCampForm({
        name: '',
        description: '',
        date: '',
        startTime: '',
        endTime: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        targetDonors: '',
      });
      fetchData();
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to create camp',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Blood Bank Dashboard</h1>
          <p className="text-muted-foreground">Manage inventory, requests, and donation camps</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={addBloodOpen} onOpenChange={setAddBloodOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Blood
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Blood to Inventory</DialogTitle>
                <DialogDescription>Record new blood units received</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddBlood} className="space-y-4">
                <div className="space-y-2">
                  <Label>Blood Group</Label>
                  <Select value={bloodForm.bloodGroup} onValueChange={(value) => setBloodForm((prev) => ({ ...prev, bloodGroup: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select blood group" />
                    </SelectTrigger>
                    <SelectContent>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                        <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Quantity</Label>
                  <Input
                    type="number"
                    min="1"
                    value={bloodForm.quantity}
                    onChange={(e) => setBloodForm((prev) => ({ ...prev, quantity: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Expiry Date</Label>
                  <Input
                    type="date"
                    value={bloodForm.expiryDate}
                    onChange={(e) => setBloodForm((prev) => ({ ...prev, expiryDate: e.target.value }))}
                  />
                </div>
                <DialogFooter>
                  <Button type="submit">Add Blood</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
          <Dialog open={newCampOpen} onOpenChange={setNewCampOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                New Camp
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Donation Camp</DialogTitle>
                <DialogDescription>Organize a new blood donation camp</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateCamp} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Camp Name *</Label>
                    <Input value={campForm.name} onChange={(e) => setCampForm((prev) => ({ ...prev, name: e.target.value }))} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Input type="date" value={campForm.date} onChange={(e) => setCampForm((prev) => ({ ...prev, date: e.target.value }))} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input value={campForm.description} onChange={(e) => setCampForm((prev) => ({ ...prev, description: e.target.value }))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Time *</Label>
                    <Input type="time" value={campForm.startTime} onChange={(e) => setCampForm((prev) => ({ ...prev, startTime: e.target.value }))} required />
                  </div>
                  <div className="space-y-2">
                    <Label>End Time *</Label>
                    <Input type="time" value={campForm.endTime} onChange={(e) => setCampForm((prev) => ({ ...prev, endTime: e.target.value }))} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Address *</Label>
                  <Input value={campForm.address} onChange={(e) => setCampForm((prev) => ({ ...prev, address: e.target.value }))} required />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>City *</Label>
                    <Input value={campForm.city} onChange={(e) => setCampForm((prev) => ({ ...prev, city: e.target.value }))} required />
                  </div>
                  <div className="space-y-2">
                    <Label>State *</Label>
                    <Input value={campForm.state} onChange={(e) => setCampForm((prev) => ({ ...prev, state: e.target.value }))} required />
                  </div>
                  <div className="space-y-2">
                    <Label>ZIP Code</Label>
                    <Input value={campForm.zipCode} onChange={(e) => setCampForm((prev) => ({ ...prev, zipCode: e.target.value }))} />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Create Camp</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Inventory Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => {
          const stock = inventory.find((inv) => inv.bloodGroup === bg);
          return (
            <Card key={bg}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">{bg}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stock?.quantity || 0}</div>
                <p className="text-xs text-muted-foreground">units available</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Requests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Inbox className="h-5 w-5" />
            Blood Requests
          </CardTitle>
          <CardDescription>Respond to blood requests from hospitals</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hospital</TableHead>
                <TableHead>Blood Group</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Urgency</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((req) => (
                <TableRow key={req._id}>
                  <TableCell>{req.hospital?.profile?.name}</TableCell>
                  <TableCell>{req.bloodGroup}</TableCell>
                  <TableCell>{req.quantity}</TableCell>
                  <TableCell>
                    <Badge variant={req.urgency === 'critical' ? 'destructive' : req.urgency === 'high' ? 'warning' : 'default'}>
                      {req.urgency}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={req.status === 'approved' ? 'success' : req.status === 'rejected' ? 'destructive' : 'default'}>
                      {req.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {req.status === 'pending' && (
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleApproveRequest(req._id)}>
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleRejectRequest(req._id)}>
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Camps */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Donation Camps
          </CardTitle>
          <CardDescription>Manage your donation camps</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Registered</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {camps.map((camp) => (
                <TableRow key={camp._id}>
                  <TableCell>{camp.name}</TableCell>
                  <TableCell>{new Date(camp.date).toLocaleDateString()}</TableCell>
                  <TableCell>{camp.location.city}, {camp.location.state}</TableCell>
                  <TableCell>{camp.registeredDonors?.length || 0}</TableCell>
                  <TableCell>
                    <Badge variant={camp.isActive ? 'success' : 'default'}>
                      {camp.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

