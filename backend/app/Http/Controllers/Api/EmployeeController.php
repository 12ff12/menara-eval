<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Employee;
use App\Models\Formateur;
use App\Models\Classroom;
use App\Models\Member;
use App\Models\Note;
use App\Models\TestClassroom;
use App\Models\Test;
use App\Models\TrueOrFalseQuestion;
use App\Models\QcmQuestion;
use App\Models\TrainerEvaluation;
use Illuminate\Support\Facades\DB;
use Exception;

class EmployeeController extends Controller
{
    public function yourClassrooms(Request $request)
    {
        $request->validate([
            'matricule' => 'required|string'
        ]);
    
        try {
            $matricule = $request->matricule;
            $employee = Employee::find($matricule);
            if (!$employee) {
                return response()->json([
                    'message' => 'Employé non trouvé',
                    'success' => false
                ], 404);
            }
    
            $classrooms = $employee->getAllClassrooms();
            foreach ($classrooms as $classroom) {
                $formateur = Formateur::find($classroom->creator_matricule);
                $classroom->trainer = $formateur ? $formateur->name : 'Formateur inconnu';
            }
            
            return response()->json([
                'classrooms' => $classrooms,
                'success' => true
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Une erreur est survenue lors de la récupération des salles de classe',
                'success' => false
            ], 500);
        }
    }

    public function findRoom(Request $request)
    {
        $request->validate([
            'roomid' => 'required|integer',
            'matricule' => 'required|string'
        ]);
        $roomid = $request->roomid;
        $matricule = $request->matricule;
        $isAlredyMemeber = Member::where('room_id', $roomid)->where('employee_matricule', $matricule)->exists();
        if ($isAlredyMemeber) {
            return response()->json([
                'message' => 'L\'employé est déjà membre de cette salle de classe',
                'success' => false
            ], 409);
        }
        $classroom = Classroom::find($roomid);
        
        
        if (!$classroom) {
            return response()->json([
                'message' => 'Salle de classe non trouvée',
                'success' => false
            ], 404);
        }
        $name = Formateur::find($classroom->creator_matricule)->name;
        $classroom->trainer = $name;
        return response()->json([
            'classroom' => $classroom,
            'success' => true
        ]);
    }

    public function getResults(Request $request)
    {
    
        $notes = Note::where('employee_matricule', $request->matricule)
    ->select("room_id", "score", "test_id")
    ->where('is_passed', true)
    ->get();

if ($notes->isEmpty()) {
    return response()->json([
        'message' => "Vous n'avez passé aucun test."
    ], 404);
}

        foreach ($notes as $note) {
            $classroom = Classroom::find($note->room_id);
            $note->formation = $classroom ? $classroom->name : null;
        }


        return response()->json([
            'notes' => $notes,
            'success' => true
        ]);
    }

    public function availableTest(Request $request){
        $classroom_id= (int)$request->classroom_id;
        $matricule=$request->matricule;
    
        $isMember = Member::where('room_id', $classroom_id)->where('employee_matricule', $matricule)->exists();
        
        if (!$isMember) {
            return response()->json([
                'message' => 'L\'employé n\'est pas membre de cette salle de classe',
                'success' => false
            ], 403);
        }
       
        $classtests= TestClassroom::where('room_id', $classroom_id)->get();
        foreach ($classtests as $classtest) {
            $ispassed= Note::where('employee_matricule', $matricule)
            ->where('test_id', $classtest->test_id)
            ->where("room_id",$classroom_id)
            ->where('is_passed', true)
            ->exists();

            $test = Test::find($classtest->test_id);
            $classroom = Classroom::find($classtest->room_id);
            
            // Get formateur name safely
            $formateur = Formateur::find($test->creator_matricule);
            $formateurName = $formateur ? $formateur->name : 'Unknown Trainer';
            
            // Prepare test data
            $classtest->name = $test->name;
            $classtest->is_passed = $ispassed;
            $classtest->formateur = $formateurName;
            
            // Remove unnecessary timestamps
            unset($test->created_at);
            unset($test->updated_at);
        }


        return response()->json([
            'tests' => $classtests,
            'success' => true
        ]);
    }

    public function gettest(Request $request){
        //add later a check if the sum of all the questions point is equal to 20
    $thescoreqcm=QcmQuestion::where("test_id",$request->test_id)->sum("points");
    $thescoretrueorfalse=TrueOrFalseQuestion::where("test_id",$request->test_id)->sum("points");
    $thescore=$thescoreqcm+$thescoretrueorfalse;
    
    if($thescore!=20){
        return response()->json([
            'message' => 'le test n\'est pas disponible',
            'success' => false
        ], 400);
    }
        
        $test_id=$request->test_id;
        $matricule=$request->matricule;
        $classroom_id=$request->classroom_id;

        $isMember = Member::where('room_id', $classroom_id)->where('employee_matricule', $matricule)->exists();
        
        if (!$isMember) {
            return response()->json([
                'message' => 'L\'employé n\'est pas membre de cette salle de classe',
                'success' => false
            ], 403);}
            $ispassed= Note::where('employee_matricule', $matricule)
            ->where('test_id', $test_id)
            ->where("room_id",$classroom_id)
            ->where('is_passed', true)
            ->exists();
        if($ispassed){
            return response()->json([
                'message' => 'Vous ne pouvez pas repasser un test',
                'success' => false
            ], 404);
         }
         $qcmquestions= QcmQuestion::where("test_id",$test_id)->get();
         foreach ($qcmquestions as $qcmquestion) {
            unset($qcmquestion->test_id);
            unset($qcmquestion->created_at);
            unset($qcmquestion->updated_at);
            unset($qcmquestion->correct_choice);
         }
     
        $trueorfalsequestions=TrueOrFalseQuestion::where("test_id",$test_id)->get();
       
        foreach ($trueorfalsequestions as $trueorfalsequestion) {
            unset($trueorfalsequestion->test_id);         
            unset($trueorfalsequestion->created_at);
            unset($trueorfalsequestion->updated_at);
            unset($trueorfalsequestion->correct_choice);
        }
        $test= Test::find($test_id);
        unset($test->created_at);
        unset($test->updated_at);
        unset($test->creator_matricule);
        unset($test->formation_name);

        return response()->json(
            [
                'qcm'=> $qcmquestions,
                "trueorfalse"=>$trueorfalsequestions,
                "test_name"=>$test->name,
                "test_id"=>$test->id,
            ]

        );
        }
     
function submitAnswers(Request $request)
{
    //add later a check if the sum of all the questions point is equal to 20
    $note = 0;
    $thescoreqcm=QcmQuestion::where("test_id",$request->test_id)->sum("points");
    $thescoretrueorfalse=TrueOrFalseQuestion::where("test_id",$request->test_id)->sum("points");
    $thescore=$thescoreqcm+$thescoretrueorfalse;
    if($thescore!=20){
        return response()->json([
            'message' => 'La somme des points des questions doit etre egale a 20',
            'success' => false
        ], 400);
    }
    foreach ($request->answers as $answer) {
        if ($answer['type'] === "qcm" && isset($answer['answer'])) {
            $correctAnswer = QcmQuestion::find($answer['id']);
            if ($correctAnswer && $correctAnswer->correct_choice == $answer['answer']) {
                $note += (float) $correctAnswer->points;
            }
        } elseif ($answer['type'] === "trueorfalse" && isset($answer['c'])) {
            $correctAnswer = TrueOrFalseQuestion::find($answer['id']);
            if ($correctAnswer && (bool)$correctAnswer->is_true === (bool)$answer['c']) {
                $note += (float) $correctAnswer->points;
            }
        }else{
            return response()->json([
                'message' => 'Réponse invalide',
                'success' => false
            ], 400);
        }
    }
    Note::create([
        'employee_matricule' => $request->user()->matricule,
        'test_id' => $request->test_id,
        'room_id' => $request->classroom_id,
        'score' => $note,
        'is_passed' => true,
    ]);
    
    return response()->json([
        'note' => $note,
        'success' => true
    ]);
}

public function logout(Request $request)
{
    DB::table('personal_access_tokens')->where('tokenable_id', $request->matricule)->delete();
    return response()->json([
        'message' => 'Déconnexion réussie',
        'success' => true
    ]);
}

public function submitformateurtest(Request $request)
{
    // Validate request
    $request->validate([
        'answers' => 'required|array|size:15',
        'answers.*.id' => 'required|integer',
        'answers.*.data' => 'nullable|string',
        'answers.*.points' => 'nullable|numeric',
        'answers.*.categorie' => 'required|string',
        'classroom_id' => 'required|integer|exists:classrooms,id',
    ]);

    $user = $request->user();
    $classroom = Classroom::findOrFail($request->classroom_id);
    $formateur = $classroom->creator_matricule;

    try {
        DB::transaction(function() use ($user, $request, $formateur) {
            // Delete old evaluation if exists
            TrainerEvaluation::where('employee_matricule', $user->matricule)
                ->where('classroom_id', $request->classroom_id)
                ->delete();

            // Create new evaluation
            TrainerEvaluation::create([
                'employee_matricule' => $user->matricule,
                'trainer_matricule' => $formateur,
                'classroom_id' => $request->classroom_id,
                'answers' => $request->answers,
            ]);

            // Add member only if not already joined
            Member::firstOrCreate([
                'employee_matricule' => $user->matricule,
                'room_id' => $request->classroom_id,
            ]);
        });
    } catch (Exception $e) {
        \Log::error("Formateur test submission failed", [
            'error' => $e->getMessage(),
            'user_id' => $user->id,
            'classroom_id' => $request->classroom_id,
        ]);

        return response()->json([
            'message' => 'An error occurred while submitting the test.',
            'success' => false
        ], 500);
    }

    return response()->json([
        'message' => 'Test submitted successfully',
        'success' => true
    ]);
}

public function quitclassroom(Request $request, $id)
{
    // Here $id = value from the URL
    $user = $request->user();

    // Validate
    $validated = validator(['id' => $id], [
        'id' => 'required|integer|exists:classrooms,id',
    ])->validate();

    // Find member
    $member = Member::where('employee_matricule', $user->matricule)
                   ->where('room_id', $id)
                   ->first();

    if (!$member) {
        return response()->json([
            'message' => 'You are not a member of this classroom',
            'success' => false
        ], 403);
    }

    $member->delete();

    return response()->json([
        'message' => 'Successfully left the classroom',
        'success' => true
    ]);
}


}