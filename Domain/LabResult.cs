using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Domain
{
    public class LabResult
    {
        /*CLINIC_NO|BARCODE|PATIENT_ID|PATIENT_NAME|DOB|GENDER|COLLECTIONDATE|COLLECTIONTIME|TESTCODE|TESTNAME|RESULT|UNIT|REFRANGELOW|REFRANGEHIGH|NOTE|NONSPECREFS*/
        public string Clinic_no { get; set; }
        public string Barcode { get; set; }
        public required string Patient_id { get; set; }
        public string Patient_name { get; set; }
        public DateTime DOB { get; set; }
        public string Gender { get; set; }
        public DateTime Collectiondate { get; set; }
        public TimeSpan Collectiontime { get; set; }
        public string Testcode { get; set; }
        public string Testname { get; set; }
        public string Result { get; set; }
        public string Unit { get; set; }
        public string Refrangelow { get; set; }
        public string Refrangehigh { get; set; }
        public string Note { get; set; }
        public string Nonspecrefs { get; set; }
    }
}